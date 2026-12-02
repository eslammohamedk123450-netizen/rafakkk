package expo.modules.sulyadhan

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build

/** يستقبل منبّه وقت الأذان، وأزرار الإشعار (لا تفتح التطبيق). */
class AdhanReceiver : BroadcastReceiver() {
  companion object {
    /** أذان تأخر أكثر من هذا (جهاز مغلق مثلًا) لا يُشغَّل، لأنه صار خارج وقته. */
    private const val MAX_LATE_MS = 15L * 60 * 1000

    fun play(ctx: Context, alarm: AdhanAlarm) {
      val intent = Intent(ctx, AdhanService::class.java)
        .setAction(AdhanService.ACTION_PLAY)
        .putExtra(AdhanScheduler.EXTRA_ID, alarm.id)
      try {
        if (Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(intent) else ctx.startService(intent)
      } catch (e: Exception) {
        AdhanNotifications.fallback(ctx, alarm)
      }
    }
  }

  override fun onReceive(context: Context, intent: Intent) {
    val ctx = context.applicationContext
    val id = intent.getStringExtra(AdhanScheduler.EXTRA_ID) ?: return
    val alarm = AdhanStore.get(ctx, id)
    when (intent.action) {
      AdhanScheduler.ACTION_FIRE -> {
        if (alarm == null) return
        if (System.currentTimeMillis() - alarm.atMillis > MAX_LATE_MS) return
        play(ctx, alarm)
      }
      AdhanNotifications.ACTION_STOP -> {
        val svc = AdhanService.running
        if (svc != null) svc.endNow(true) else if (alarm != null) AdhanNotifications.cancel(ctx, alarm)
      }
      AdhanNotifications.ACTION_STOP_REMIND -> {
        AdhanService.running?.endNow(false)
        if (alarm != null) { AdhanNotifications.cancel(ctx, alarm); AdhanScheduler.remind(ctx, alarm) }
      }
      AdhanNotifications.ACTION_REMIND -> {
        if (alarm != null) { AdhanNotifications.cancel(ctx, alarm); AdhanScheduler.remind(ctx, alarm) }
      }
      AdhanNotifications.ACTION_LOG -> {
        AdhanService.running?.endNow(false)
        if (alarm != null) {
          AdhanStore.addLog(ctx, alarm.prayerId, alarm.dateKey)
          AdhanNotifications.cancel(ctx, alarm)
        }
      }
      AdhanNotifications.ACTION_REPLAY -> {
        AdhanService.running?.endNow(false)
        if (alarm != null) play(ctx, alarm)
      }
    }
  }
}

class AdhanBootReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    AdhanScheduler.rearmFuture(context.applicationContext)
  }
}
