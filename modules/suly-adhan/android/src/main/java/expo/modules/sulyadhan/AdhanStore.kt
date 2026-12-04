package expo.modules.sulyadhan

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject

/** تنبيه أذان واحد كما أرسله التطبيق. يُحفظ على القرص ليعمل بعد إعادة التشغيل وبعد إغلاق التطبيق. */
data class AdhanAlarm(
  val id: String,
  val atMillis: Long,
  val prayerId: String,
  val dateKey: String,
  val title: String,
  val body: String,
  val endedBody: String,
  val sound: String,
  val fallbackChannelId: String,
  val volumePercent: Int,
  val remindMinutes: Int,
  val labelStop: String,
  val labelStopRemind: String,
  val labelLog: String,
  val labelReplay: String,
  val labelRemind: String,
  /** مسار ملف محمّل على الجهاز (لأصوات الأذان غير المضمّنة)؛ فارغ للأصوات المضمّنة. */
  val soundPath: String = "",
) {
  /** رقم الإشعار ثابت لكل أذان، وإشعار التذكير يستبدل إشعار الأذان نفسه. */
  val notificationId: Int
    get() = (baseId().hashCode() and 0x7fffffff) % 100000 + 1000

  fun baseId(): String = id.removeSuffix("-r")

  fun toJson(): JSONObject = JSONObject()
    .put("id", id).put("atMillis", atMillis).put("prayerId", prayerId).put("dateKey", dateKey)
    .put("title", title).put("body", body).put("endedBody", endedBody).put("sound", sound)
    .put("fallbackChannelId", fallbackChannelId).put("volumePercent", volumePercent)
    .put("remindMinutes", remindMinutes).put("labelStop", labelStop)
    .put("labelStopRemind", labelStopRemind).put("labelLog", labelLog)
    .put("labelReplay", labelReplay).put("labelRemind", labelRemind)
    .put("soundPath", soundPath)

  companion object {
    fun fromJson(o: JSONObject) = AdhanAlarm(
      id = o.getString("id"),
      atMillis = o.getLong("atMillis"),
      prayerId = o.optString("prayerId"),
      dateKey = o.optString("dateKey"),
      title = o.optString("title"),
      body = o.optString("body"),
      endedBody = o.optString("endedBody"),
      sound = o.optString("sound"),
      fallbackChannelId = o.optString("fallbackChannelId"),
      volumePercent = o.optInt("volumePercent", 0),
      remindMinutes = o.optInt("remindMinutes", 5),
      labelStop = o.optString("labelStop", "Stop"),
      labelStopRemind = o.optString("labelStopRemind", "Stop and remind"),
      labelLog = o.optString("labelLog", "Log prayer"),
      labelReplay = o.optString("labelReplay", "Replay"),
      labelRemind = o.optString("labelRemind", "Remind me"),
      soundPath = o.optString("soundPath"),
    )
  }
}

object AdhanStore {
  private const val PREFS = "suly_adhan"
  private const val KEY_ALARMS = "alarms"
  private const val KEY_LOGS = "pendingLogs"

  private fun prefs(ctx: Context) = ctx.applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

  @Synchronized
  fun all(ctx: Context): List<AdhanAlarm> {
    val raw = prefs(ctx).getString(KEY_ALARMS, null) ?: return emptyList()
    return try {
      val arr = JSONArray(raw)
      (0 until arr.length()).mapNotNull { runCatching { AdhanAlarm.fromJson(arr.getJSONObject(it)) }.getOrNull() }
    } catch (e: Exception) {
      emptyList()
    }
  }

  @Synchronized
  fun saveAll(ctx: Context, list: List<AdhanAlarm>) {
    val arr = JSONArray()
    list.forEach { arr.put(it.toJson()) }
    prefs(ctx).edit().putString(KEY_ALARMS, arr.toString()).apply()
  }

  fun get(ctx: Context, id: String): AdhanAlarm? = all(ctx).firstOrNull { it.id == id }

  @Synchronized
  fun put(ctx: Context, alarm: AdhanAlarm) {
    saveAll(ctx, all(ctx).filter { it.id != alarm.id } + alarm)
  }

  @Synchronized
  fun addLog(ctx: Context, prayerId: String, dateKey: String) {
    val arr = JSONArray(prefs(ctx).getString(KEY_LOGS, "[]"))
    arr.put(JSONObject().put("prayerId", prayerId).put("dateKey", dateKey).put("at", System.currentTimeMillis()))
    prefs(ctx).edit().putString(KEY_LOGS, arr.toString()).apply()
  }

  /** يعيد السجلات المعلقة (نص JSON) ويمسحها. */
  @Synchronized
  fun consumeLogs(ctx: Context): String {
    val raw = prefs(ctx).getString(KEY_LOGS, "[]") ?: "[]"
    prefs(ctx).edit().remove(KEY_LOGS).apply()
    return raw
  }
}
