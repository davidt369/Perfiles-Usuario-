// Monkey patch for react-native-css-interop aspect-ratio crash
// Safely override parseAspectRatio to avoid reading undefined ratio indexes.
(function(){
  try {
    const declModPath = require.resolve('react-native-css-interop/dist/css-to-rn/index.js');
    const lib = require(declModPath);
    if (lib && lib.parseDeclaration && !lib.__patchedAspect) {
      const orig = lib.parseDeclaration;
      lib.parseDeclaration = function(declaration, options){
        if (declaration && declaration.property === 'aspect-ratio') {
          const val = declaration.value;
            if (!val || (val && typeof val === 'object' && 'ratio' in val && (!val.ratio || !Array.isArray(val.ratio)))) {
              return; // skip invalid aspect-ratio
            }
            if (val && val.ratio && Array.isArray(val.ratio)) {
              if (val.ratio.length < 2) return; // skip
            }
        }
        try { return orig(declaration, options); } catch(e){ return; }
      };
      lib.__patchedAspect = true;
    }
  } catch(e) {
    // ignore
  }
})();
