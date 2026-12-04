package expo.modules.sulyadhan

import android.content.Context
import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class SulyAdhanModule : Module() {
  private fun ctx(): Context = appContext.reactContext ?: throw Exceptions.ReactContextLost()

  override fun definition() = ModuleDefinition {
    Name("SulyAdhan")

    Function("canScheduleExact") { AdhanScheduler.canExact(ctx()) }
    Function("scheduleAll") { json: String -> AdhanScheduler.replaceAll(ctx(), json) }
    Function("scheduleOne") { json: String -> AdhanScheduler.addOne(ctx(), json) }
    Function("cancelAll") { AdhanScheduler.cancelAll(ctx()) }
    Function("consumePendingLogs") { AdhanStore.consumeLogs(ctx()) }
    // معاينة صوت الأذان داخل الشاشة: المورد المضمّن أو ملف محمّل على الجهاز.
    Function("previewSound") { sound: String, path: String -> AdhanPreview.play(ctx(), sound, path) }
    Function("stopPreview") { AdhanPreview.stop() }
    Function("isPreviewPlaying") { sound: String -> AdhanPreview.isPlaying(sound) }
  }
}
