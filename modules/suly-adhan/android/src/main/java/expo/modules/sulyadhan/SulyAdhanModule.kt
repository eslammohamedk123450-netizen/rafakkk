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
  }
}
