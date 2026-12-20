// يضيف التقاط أزرار الصوت في MainActivity عشان دوسة مزدوجة على زرار الصوت توقف الأذان.
// أندرويد لا يسلّم أزرار الصوت لتطبيق في الخلفية، فده يعمل والتطبيق مفتوح فقط.
const { withMainActivity } = require("expo/config-plugins");

const IMPORTS = [
  "import android.view.KeyEvent",
  "import expo.modules.sulyadhan.VolumeStop",
];

const HANDLER = `
  // دوسة مزدوجة على زرار الصوت توقف الأذان (والتطبيق مفتوح فقط).
  override fun dispatchKeyEvent(event: KeyEvent): Boolean {
    if (VolumeStop.handleKeyEvent(this, event)) return true
    return super.dispatchKeyEvent(event)
  }
`;

module.exports = function withVolumeStop(config) {
  return withMainActivity(config, (cfg) => {
    if (cfg.modResults.language !== "kt") return cfg;
    let src = cfg.modResults.contents;
    if (src.includes("VolumeStop.handleKeyEvent")) return cfg;
    for (const line of IMPORTS) {
      if (!src.includes(line)) src = src.replace(/^(package [^\n]+\n)/m, `$1\n${line}\n`);
    }
    src = src.replace(/class\s+MainActivity[^\n{]*\{/, (match) => `${match}${HANDLER}`);
    cfg.modResults.contents = src;
    return cfg;
  });
};
