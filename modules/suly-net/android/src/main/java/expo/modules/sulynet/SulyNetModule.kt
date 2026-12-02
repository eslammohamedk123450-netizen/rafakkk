package expo.modules.sulynet

import android.content.Context
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/** نوع الشبكة الحالية: "wifi" (غير مقيسة)، "cellular" (مقيسة)، "offline"، أو "unknown". */
class SulyNetModule : Module() {
  private fun ctx(): Context = appContext.reactContext ?: throw Exceptions.ReactContextLost()

  override fun definition() = ModuleDefinition {
    Name("SulyNet")

    Function("networkType") {
      val cm = ctx().getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager
      val caps = cm?.getNetworkCapabilities(cm.activeNetwork)
      when {
        cm == null -> "unknown"
        caps == null -> "offline"
        !caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) -> "offline"
        caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_NOT_METERED) -> "wifi"
        caps.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR) -> "cellular"
        else -> "cellular"
      }
    }
  }
}
