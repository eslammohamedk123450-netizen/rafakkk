package expo.modules.sulyadhan

import android.content.Context
import android.view.KeyEvent

/**
 * إيقاف الأذان بدوسة مزدوجة على زرار الصوت.
 * أندرويد لا يسلّم أزرار الصوت لتطبيق في الخلفية، فده يعمل فقط والتطبيق مفتوح والنشاط في المقدمة.
 * زرار «إيقاف» في الإشعار يفضل هو الطريق اللي يعمل والشاشة مقفولة.
 */
object VolumeStop {
  /** أقصى فاصل بين الدوستين عشان تتحسب دوسة مزدوجة. */
  const val DOUBLE_PRESS_MS = 700L

  private var lastPressAt = 0L
  private var lastKeyCode = 0

  /** يرجّع true لو الحدث استُهلك (اتنفّذ إيقاف الأذان). */
  fun handleKeyEvent(context: Context, event: KeyEvent): Boolean {
    if (event.action != KeyEvent.ACTION_DOWN || event.repeatCount > 0) return false
    val code = event.keyCode
    if (code != KeyEvent.KEYCODE_VOLUME_UP && code != KeyEvent.KEYCODE_VOLUME_DOWN) return false
    val service = AdhanService.running
    if (service == null) {
      // مفيش أذان شغال: منستعلكش الزرار، والصوت يشتغل طبيعي.
      lastPressAt = 0L
      return false
    }
    val now = System.currentTimeMillis()
    if (code == lastKeyCode && now - lastPressAt <= DOUBLE_PRESS_MS) {
      lastPressAt = 0L
      lastKeyCode = 0
      service.endNow(true)
      return true
    }
    lastKeyCode = code
    lastPressAt = now
    return false
  }
}
