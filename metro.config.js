const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Metro's default terser output escapes every non-ASCII character as \uXXXX (6 bytes for a 2-byte
// Arabic letter). The app ships ~13 MB of Arabic content, so this tripled the raw bundle size.
// Emit UTF-8 directly: the web bundle is served as UTF-8 and Hermes reads UTF-8 source.
config.transformer = {
  ...config.transformer,
  minifierConfig: {
    ...config.transformer.minifierConfig,
    output: { ...config.transformer.minifierConfig?.output, ascii_only: false },
  },
};

module.exports = withNativeWind(config, {
  input: "./global.css",
});
