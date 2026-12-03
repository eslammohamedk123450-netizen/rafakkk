// يُعطّل فحص lint في بناء الإصدار. فحص lint كان يسقط بخطأ نفاد ذاكرة
// (OutOfMemoryError) داخل assembleRelease فيعطّل بناء الـ APK بالكامل.
const { withAppBuildGradle } = require("expo/config-plugins");

module.exports = function withAndroidNoLint(config) {
  return withAppBuildGradle(config, (cfg) => {
    if (cfg.modResults.language !== "groovy") return cfg;
    let src = cfg.modResults.contents;
    if (!/checkReleaseBuilds/.test(src)) {
      src = src.replace(/android\s*\{/, (match) =>
        `${match}\n    lint {\n        checkReleaseBuilds false\n        abortOnError false\n    }`,
      );
      cfg.modResults.contents = src;
    }
    return cfg;
  });
};
