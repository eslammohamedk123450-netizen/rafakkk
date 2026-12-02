package expo.modules.sulyadhan

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import org.json.JSONArray

object AdhanScheduler {
  const val ACTION_FIRE = "expo.modules.sulyadhan.FIRE"
  const val EXTRA_ID = "alarmId"
  /** بقاء أذان مضى وقته محفوظًا حتى تعمل أزرار «إعادة» و«تسجيل الصلاة» من الإشعار الباقي. */
  private const val KEEP_PAST_MS = 12L * 60 * 60 * 1000

  fun canExact(ctx: Context): Boolean {
    if (Build.VERSION.SDK_INT < 31) return true
    val am = ctx.getSystemService(AlarmManager::class.java) ?: return false
    return am.canScheduleExactAlarms()
  }

  private fun firePending(ctx: Context, id: String): PendingIntent {
    val intent = Intent(ctx, AdhanReceiver::class.java)
      .setAction(ACTION_FIRE)
      .setData(Uri.parse("suly-adhan://alarm/" + Uri.encode(id)))
      .putExtra(EXTRA_ID, id)
    return PendingIntent.getBroadcast(ctx, 0, intent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
  }

  /** يضبط منبّهًا دقيقًا يوقظ الجهاز. إن لم يُسمح بالمنبّهات الدقيقة يُستخدم منبّه غير دقيق بدل ألا يرنّ شيء. */
  fun arm(ctx: Context, alarm: AdhanAlarm): Boolean {
    val am = ctx.getSystemService(AlarmManager::class.java) ?: return false
    val pi = firePending(ctx, alarm.id)
    if (canExact(ctx)) {
      try {
        am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, alarm.atMillis, pi)
        return true
      } catch (e: SecurityException) {
        // يسقط إلى المنبّه غير الدقيق أدناه
      }
    }
    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, alarm.atMillis, pi)
    return false
  }

  fun cancel(ctx: Context, id: String) {
    val am = ctx.getSystemService(AlarmManager::class.java) ?: return
    am.cancel(firePending(ctx, id))
  }

  /** يستبدل الأذانات القادمة بالقائمة الجديدة، ويُبقي الماضية القريبة وتذكيرات «-r» المعلقة. */
  fun replaceAll(ctx: Context, json: String): Int {
    val now = System.currentTimeMillis()
    val incoming = JSONArray(json).let { arr ->
      (0 until arr.length()).mapNotNull { runCatching { AdhanAlarm.fromJson(arr.getJSONObject(it)) }.getOrNull() }
    }.filter { it.atMillis > now }
    val old = AdhanStore.all(ctx)
    val keep = old.filter { (it.atMillis <= now && now - it.atMillis < KEEP_PAST_MS) || (it.id.endsWith("-r") && it.atMillis > now) }
    val keepIds = keep.map { it.id }.toSet()
    old.filter { it.id !in keepIds }.forEach { cancel(ctx, it.id) }
    val merged = keep + incoming.filter { it.id !in keepIds }
    AdhanStore.saveAll(ctx, merged)
    incoming.forEach { arm(ctx, it) }
    return incoming.size
  }

  fun cancelAll(ctx: Context) {
    AdhanStore.all(ctx).forEach { cancel(ctx, it.id) }
    AdhanStore.saveAll(ctx, emptyList())
  }

  /** يضيف تنبيهًا واحدًا دون المساس بالباقي (تجربة الأذان). */
  fun addOne(ctx: Context, json: String) {
    val alarm = AdhanAlarm.fromJson(org.json.JSONObject(json))
    AdhanStore.put(ctx, alarm)
    arm(ctx, alarm)
  }

  fun remind(ctx: Context, alarm: AdhanAlarm) {
    val at = System.currentTimeMillis() + alarm.remindMinutes.coerceAtLeast(1) * 60_000L
    val next = alarm.copy(id = alarm.baseId() + "-r", atMillis = at)
    AdhanStore.put(ctx, next)
    arm(ctx, next)
  }

  /** بعد إعادة التشغيل أو تحديث التطبيق: يعيد ضبط ما بقي من المستقبل. */
  fun rearmFuture(ctx: Context) {
    val now = System.currentTimeMillis()
    AdhanStore.all(ctx).filter { it.atMillis > now }.forEach { arm(ctx, it) }
  }
}
