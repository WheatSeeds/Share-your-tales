const template = ({ componentName, jsx, props }, { tpl }) => {
  return tpl`
    import * as React from 'react';
    import { Svg, Path, G, Rect, Defs, ClipPath, LinearGradient, Stop } from 'react-native-svg';
    import type { SvgProps } from 'react-native-svg';

    const ${componentName} = (${props}) => (
      ${jsx}
    );

    export default ${componentName};
  `;
};

module.exports = template;
