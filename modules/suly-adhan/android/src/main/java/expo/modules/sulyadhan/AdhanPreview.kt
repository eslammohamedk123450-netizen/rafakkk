package expo.modules.sulyadhan

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioManager
import android.media.MediaPlayer
import java.io.File

/**
 * تشغيل تجريبي لصوت الأذان من داخل الشاشة: مشغّل واحد بلا خدمة أمامية ولا إشعار.
 * يستعمل المورد المضمّن في الحزمة (res/raw) أو ملفًا محمّلًا على الجهاز، فلا تحتاج
 * المعاينة نسخة ثانية من الملف داخل الحزمة.
 */
object AdhanPreview {
  private var player: MediaPlayer? = null

  @Volatile
  private var playing: String = ""

  fun stop() {
    player?.let {
      runCatching { it.stop() }
      runCatching { it.release() }
    }
    player = null
    playing = ""
  }

  fun play(ctx: Context, sound: String, path: String): Boolean {
    stop()
    val attrs = AudioAttributes.Builder()
      .setUsage(AudioAttributes.USAGE_MEDIA)
      .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
      .build()
    val mp = build(ctx, sound, path, attrs) ?: return false
    mp.setOnCompletionListener { stop() }
    mp.setOnErrorListener { _, _, _ ->
      stop()
      true
    }
    mp.start()
    player = mp
    playing = sound
    return true
  }

  fun isPlaying(sound: String): Boolean = playing == sound && player?.isPlaying == true

  private fun build(ctx: Context, sound: String, path: String, attrs: AudioAttributes): MediaPlayer? {
    val file = path.removePrefix("file://")
    if (file.isNotEmpty() && File(file).isFile) {
      runCatching {
        return MediaPlayer().apply {
          setDataSource(file)
          setAudioAttributes(attrs)
          prepare()
        }
      }
    }
    val name = sound.substringBeforeLast('.')
    var resId = ctx.resources.getIdentifier(name, "raw", ctx.packageName)
    if (resId == 0) resId = ctx.resources.getIdentifier("adhan_1", "raw", ctx.packageName)
    if (resId == 0) return null
    return MediaPlayer.create(ctx, resId, attrs, AudioManager.AUDIO_SESSION_ID_GENERATE)
  }
}
