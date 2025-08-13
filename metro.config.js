const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

config.resolver = {
  ...config.resolver,
  sourceExts: [...config.resolver.sourceExts, 'css'],
};

// No se establece babelTransformerPath manualmente; NativeWind v4 usa su plugin de Babel ya configurado en babel.config.js

module.exports = withNativeWind(config, {
  input: './global.css',
});
