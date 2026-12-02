package expo.modules.sulyadhan

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.net.Uri
import android.os.Build

object AdhanNotifications {
  const val CHANNEL_ID = "suly-adhan-service"

  const val ACTION_STOP = "expo.modules.sulyadhan.STOP"
  const val ACTION_STOP_REMIND = "expo.modules.sulyadhan.STOP_REMIND"
  const val ACTION_LOG = "expo.modules.sulyadhan.LOG"
  const val ACTION_REPLAY = "expo.modules.sulyadhan.REPLAY"
  const val ACTION_REMIND = "expo.modules.sulyadhan.REMIND"

  /** قناة صامتة: الصوت يأتي من مشغّل الخدمة نفسها وليس من القناة، فلا يتكرر ولا يتوقف بفتح الستارة. */
  fun ensureChannel(ctx: Context) {
    if (Build.VERSION.SDK_INT < 26) return
    val nm = ctx.getSystemService(NotificationManager::class.java) ?: return
    if (nm.getNotificationChannel(CHANNEL_ID) != null) return
    val ch = NotificationChannel(CHANNEL_ID, "Adhan playback", NotificationManager.IMPORTANCE_HIGH)
    ch.setSound(null, null)
    ch.enableVibration(false)
    ch.setShowBadge(false)
    ch.lockscreenVisibility = Notification.VISIBILITY_PUBLIC
    nm.createNotificationChannel(ch)
  }

  private fun smallIcon(ctx: Context): Int {
    val id = ctx.resources.getIdentifier("notification_icon", "drawable", ctx.packageName)
    return if (id != 0) id else ctx.applicationInfo.icon
  }

  private const val ACCENT = 0xFF188D7F.toInt()

  /** شعار التطبيق كأيقونة كبيرة (من أيقونة التشغيل). */
  private fun largeIcon(ctx: Context): Bitmap? = try {
    val d = ctx.packageManager.getApplicationIcon(ctx.packageName)
    val size = 192
    val bmp = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888)
    val canvas = Canvas(bmp)
    d.setBounds(0, 0, size, size)
    d.draw(canvas)
    bmp
  } catch (e: Exception) {
    null
  }

  private fun branded(ctx: Context, b: Notification.Builder): Notification.Builder {
    b.setSmallIcon(smallIcon(ctx)).setColor(ACCENT)
    largeIcon(ctx)?.let { b.setLargeIcon(it) }
    return b
  }

  private fun actionPending(ctx: Context, action: String, alarm: AdhanAlarm): PendingIntent {
    val intent = Intent(ctx, AdhanReceiver::class.java)
      .setAction(action)
      .setData(Uri.parse("suly-adhan://action/" + Uri.encode(alarm.id) + "/" + action))
      .putExtra(AdhanScheduler.EXTRA_ID, alarm.id)
    return PendingIntent.getBroadcast(ctx, 0, intent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
  }

  @Suppress("DEPRECATION")
  private fun base(ctx: Context): Notification.Builder {
    ensureChannel(ctx)
    return if (Build.VERSION.SDK_INT >= 26) Notification.Builder(ctx, CHANNEL_ID) else Notification.Builder(ctx)
  }

  /**
   * إشعار أثناء التشغيل. لا يوجد contentIntent عمدًا، فلمس الإشعار لا يفتح التطبيق.
   * الأزرار: إنهاء، إنهاء وتذكير، تسجيل الصلاة.
   */
  @Suppress("DEPRECATION")
  fun playing(ctx: Context, a: AdhanAlarm): Notification {
    val b = branded(ctx, base(ctx))
      .setContentTitle(a.title)
      .setContentText(a.body)
      .setOngoing(true)
      .setAutoCancel(false)
      .setOnlyAlertOnce(true)
      .setCategory(Notification.CATEGORY_ALARM)
      .setVisibility(Notification.VISIBILITY_PUBLIC)
      .addAction(0, a.labelStop, actionPending(ctx, ACTION_STOP, a))
      .addAction(0, a.labelStopRemind, actionPending(ctx, ACTION_STOP_REMIND, a))
      .addAction(0, a.labelLog, actionPending(ctx, ACTION_LOG, a))
    if (Build.VERSION.SDK_INT >= 31) b.setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE)
    return b.build()
  }

  /** إشعار يبقى بعد انتهاء الأذان أو إيقافه، قابل للإزالة بالسحب، وبلا فتح للتطبيق. */
  @Suppress("DEPRECATION")
  fun ended(ctx: Context, a: AdhanAlarm): Notification =
    branded(ctx, base(ctx))
      .setContentTitle(a.title)
      .setContentText(a.endedBody)
      .setOngoing(false)
      .setAutoCancel(false)
      .setOnlyAlertOnce(true)
      .setCategory(Notification.CATEGORY_REMINDER)
      .setVisibility(Notification.VISIBILITY_PUBLIC)
      .addAction(0, a.labelReplay, actionPending(ctx, ACTION_REPLAY, a))
      .addAction(0, a.labelRemind, actionPending(ctx, ACTION_REMIND, a))
      .addAction(0, a.labelLog, actionPending(ctx, ACTION_LOG, a))
      .build()

  /** احتياطي إن تعذّر تشغيل الخدمة: إشعار عادي على قناة الأذان التي ينشئها التطبيق (بصوتها). */
  @Suppress("DEPRECATION")
  fun fallback(ctx: Context, a: AdhanAlarm) {
    val nm = ctx.getSystemService(NotificationManager::class.java) ?: return
    val b = if (Build.VERSION.SDK_INT >= 26 && a.fallbackChannelId.isNotEmpty() && nm.getNotificationChannel(a.fallbackChannelId) != null)
      Notification.Builder(ctx, a.fallbackChannelId) else base(ctx)
    nm.notify(a.notificationId, branded(ctx, b).setContentTitle(a.title).setContentText(a.body).setAutoCancel(true).build())
  }

  fun cancel(ctx: Context, a: AdhanAlarm) {
    ctx.getSystemService(NotificationManager::class.java)?.cancel(a.notificationId)
  }
}
