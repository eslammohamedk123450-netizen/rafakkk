package expo.modules.sulyadhan

import android.app.NotificationManager
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.media.MediaPlayer
import android.os.Build
import android.os.IBinder
import android.os.PowerManager
import java.io.File

/**
 * خدمة أمامية تشغّل ملف الأذان كاملًا مرة واحدة ثم تنتهي وحدها.
 * الوضع العادي على مجرى الوسائط فيتبع صوت الهاتف، ووضع «أذان عالٍ» على مجرى المنبّه مع رفع الصوت.
 * بما أن الصوت من مشغّلها وليس من قناة إشعار، فسحب الستارة لا يوقفه.
 */
class AdhanService : Service() {
  companion object {
    const val ACTION_PLAY = "expo.modules.sulyadhan.PLAY"
    @Volatile var running: AdhanService? = null
  }

  private var player: MediaPlayer? = null
  private var alarm: AdhanAlarm? = null
  private var focus: AudioFocusRequest? = null
  private var previousVolume: Int? = null
  private var finished = false

  override fun onBind(intent: Intent?): IBinder? = null

  override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
    val id = intent?.getStringExtra(AdhanScheduler.EXTRA_ID)
    val a = id?.let { AdhanStore.get(this, it) }
    if (a == null) {
      // startForegroundService يفرض استدعاء startForeground، فنُظهر إشعارًا مؤقتًا ثم ننهي.
      AdhanNotifications.ensureChannel(this)
      startForegroundCompat(1, AdhanNotifications.playing(this, AdhanAlarm("none", 0, "", "", "", "", "", "", "", 0, 5, "", "", "", "", "")))
      stopForeground(true)
      stopSelf()
      return START_NOT_STICKY
    }
    // أذان آخر يعمل الآن: نوقفه أولًا.
    running?.takeIf { it !== this }?.endNow(false)
    running = this
    alarm = a
    finished = false
    startForegroundCompat(a.notificationId, AdhanNotifications.playing(this, a))
    if (!startPlayback(a)) endNow(true)
    return START_NOT_STICKY
  }

  private fun startForegroundCompat(nid: Int, n: android.app.Notification) {
    if (Build.VERSION.SDK_INT >= 29) startForeground(nid, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK)
    else startForeground(nid, n)
  }

  private fun startPlayback(a: AdhanAlarm): Boolean {
    // volumePercent > 0 يعني «أذان عالٍ»: مجرى المنبّه مع رفع الصوت. غير ذلك يتبع الأذان صوت الوسائط في الهاتف.
    val loud = a.volumePercent > 0
    val usage = if (loud) AudioAttributes.USAGE_ALARM else AudioAttributes.USAGE_MEDIA
    val stream = if (loud) AudioManager.STREAM_ALARM else AudioManager.STREAM_MUSIC
    val attrs = AudioAttributes.Builder()
      .setUsage(usage)
      .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
      .build()
    val am = getSystemService(Context.AUDIO_SERVICE) as AudioManager
    raiseVolume(am, a.volumePercent)
    requestFocus(am, attrs, stream)
    val mp = buildPlayer(a, attrs) ?: return false
    mp.setWakeMode(applicationContext, PowerManager.PARTIAL_WAKE_LOCK)
    mp.setOnCompletionListener { endNow(true) }
    mp.setOnErrorListener { _, _, _ -> endNow(true); true }
    player = mp
    mp.start()
    return true
  }

  /** يبني المشغّل: الملف المحمّل على الجهاز أولًا، ثم المورد المضمّن، ثم المؤذن الأول الافتراضي. */
  private fun buildPlayer(a: AdhanAlarm, attrs: AudioAttributes): MediaPlayer? {
    // المسار يصل من جافاسكربت بصيغة file://، و MediaPlayer يقبل المسار المجرد.
    val path = a.soundPath.removePrefix("file://")
    if (path.isNotEmpty() && File(path).isFile) {
      try {
        return MediaPlayer().apply {
          setDataSource(path)
          setAudioAttributes(attrs)
          prepare()
        }
      } catch (e: Exception) {
        // ملف تالف أو غير مقروء: نكمل إلى المورد المضمّن.
      }
    }
    var resId = resources.getIdentifier(a.sound.substringBeforeLast('.'), "raw", packageName)
    // صوت غير مضمّن في الحزمة (صوت محمّل فقد ملفه): نرجع إلى الافتراضي حتى لا يفوت الأذان.
    if (resId == 0) resId = resources.getIdentifier("adhan_1", "raw", packageName)
    if (resId == 0) return null
    return MediaPlayer.create(this, resId, attrs, AudioManager.AUDIO_SESSION_ID_GENERATE)
  }

  /** يرفع صوت المنبّه إلى الحد المطلوب إن كان أقل، ويعيد القيمة السابقة عند الانتهاء. */
  private fun raiseVolume(am: AudioManager, percent: Int) {
    if (percent <= 0) return
    try {
      val max = am.getStreamMaxVolume(AudioManager.STREAM_ALARM)
      val cur = am.getStreamVolume(AudioManager.STREAM_ALARM)
      val target = ((max * percent.coerceIn(1, 100)) + 99) / 100
      if (cur < target) {
        previousVolume = cur
        am.setStreamVolume(AudioManager.STREAM_ALARM, target, 0)
      }
    } catch (e: SecurityException) {
      // وضع «عدم الإزعاج» قد يمنع تغيير الصوت؛ يستمر التشغيل بالصوت الحالي.
    }
  }

  private fun restoreVolume() {
    val prev = previousVolume ?: return
    previousVolume = null
    try {
      (getSystemService(Context.AUDIO_SERVICE) as AudioManager).setStreamVolume(AudioManager.STREAM_ALARM, prev, 0)
    } catch (e: SecurityException) {
    }
  }

  @Suppress("DEPRECATION")
  private fun requestFocus(am: AudioManager, attrs: AudioAttributes, stream: Int) {
    if (Build.VERSION.SDK_INT >= 26) {
      val req = AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT).setAudioAttributes(attrs).build()
      focus = req
      am.requestAudioFocus(req)
    } else {
      am.requestAudioFocus(null, stream, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT)
    }
  }

  private fun releasePlayer() {
    player?.let {
      try { if (it.isPlaying) it.stop() } catch (e: IllegalStateException) {}
      it.release()
    }
    player = null
    restoreVolume()
    val am = getSystemService(Context.AUDIO_SERVICE) as AudioManager
    if (Build.VERSION.SDK_INT >= 26) focus?.let { am.abandonAudioFocusRequest(it) }
    focus = null
  }

  /**
   * ينهي التشغيل. keepNotification=true: يبقى إشعار «انتهى الأذان» بأزراره. false: يُزال الإشعار.
   */
  @Synchronized
  fun endNow(keepNotification: Boolean) {
    if (finished) return
    finished = true
    releasePlayer()
    val a = alarm
    if (keepNotification && a != null) {
      stopForeground(Service.STOP_FOREGROUND_DETACH)
      (getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager)
        .notify(a.notificationId, AdhanNotifications.ended(this, a))
    } else {
      stopForeground(Service.STOP_FOREGROUND_REMOVE)
    }
    if (running === this) running = null
    stopSelf()
  }

  override fun onDestroy() {
    if (!finished) releasePlayer()
    if (running === this) running = null
    super.onDestroy()
  }
}
