import React, { useMemo } from 'react';
import {
    Platform,
    Text as RNText,
    StyleProp,
    StyleSheet,
    TextProps,
    TextStyle,
} from 'react-native';
import { getFontFamily } from '../../../utils/font';

import { Platform as NativePlatform } from 'react-native';

const PLATFORM = NativePlatform.OS;
const isAndroid = PLATFORM === 'android';
const isIos = PLATFORM === 'ios';

export interface CustomTextProps extends TextProps {
  color?: string;
  loadingColor?: string;
  mode?: string;
  type?: string;
  theme?: string;
  bold?: boolean;
  regular?: boolean;
  medium?: boolean;
  semibold?: boolean;
  top?: number;
  left?: number;
  size?: number;
  height?: number;
  spacing?: number;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  flex?: number;
  pad?: number;
  backgroundColor?: string;
  borderRadius?: number;
  position?: 'absolute' | 'relative';
  style?: object;
  mt?: number;
  mb?: number;
  ml?: number;
  mr?: number;
  mx?: number;
  my?: number;
  m?: number;
}

const Text: React.FC<CustomTextProps> = ({
  theme,
  color,
  bold,
  semibold,
  regular,
  medium,
  top,
  left,
  size,
  type,
  flex,
  pad,
  borderRadius,
  position,
  backgroundColor,
  spacing,
  align,
  style,
  mode,
  height,
  mt,
  mb,
  ml,
  mr,
  mx,
  my,
  m,
  ...props
}) => {
  // const colorByMode = useMemo(() => getColor(), [mode]);
  const fontWeight = useMemo(
    () => getFontWeight(),
    [bold, semibold, regular, medium, type]
  );
  const fontSizeBaseOnTheme = useMemo(
    () => makeStyleBaseOnTheme(theme),
    [theme]
  );

   const getTextFont = (
    type?: string,
    bold?: boolean,
    semibold?: boolean,
    medium?: boolean,
    regular?: boolean
  ) => {
    if (Platform.OS==='android') {
      if (bold || type === 'bold') {
        return getFontFamily('bold');
      }
  
      if (semibold || type === 'semibold') {
        return getFontFamily('semibold');
      }
  
      if (regular || type === 'regular') {
        return getFontFamily('regular');
      }
  
      if (medium || type === 'medium') {
        return getFontFamily('medium');
      }
  
      return getFontFamily('medium');
    }
  
    return getFontFamily();
  };


  const fontFamily = useMemo(
    () => getTextFont(type, bold, semibold, medium, regular),
    [type, bold, semibold, medium, regular]
  );

  const finalStyle: StyleProp<TextStyle> = StyleSheet.flatten([
    fontSizeBaseOnTheme,
    { color: color },
    { fontWeight: fontWeight },
    { fontFamily },
    size ? { fontSize: size } : undefined,
    spacing ? { letterSpacing: spacing } : undefined,
    {
      padding: pad,
      textAlign: align,
      flex,
      top,
      left,
      backgroundColor,
      borderRadius,
      position,
      height,
      marginTop: mt,
      marginBottom: mb,
      marginLeft: ml,
      marginRight: mr,
      marginHorizontal: mx,
      marginVertical: my,
      margin: m,
    },
    style,
  ]);

  return (
    <RNText style={finalStyle} allowFontScaling={false} {...props}>
      {props.children}
    </RNText>
  );


  function getFontWeight() {
    if (Platform.OS === 'ios') {
      if (bold || type === 'bold') {
        return '700';
      }
      if (semibold || type === 'semibold') {
        return '600';
      }
      if (medium || type === 'medium') {
        return '500';
      }
    }
    return '400';
  }

  function makeStyleBaseOnTheme(theme?: string) {
    switch (theme) {
      case 'XS':
        return EXTRA_SMALL;
      case 'S':
        return SMALL;
      case 'SM2':
        return SMALL_MEDIUM_TWO;
      case 'SM':
        return SMALL_MEDIUM;
      case 'BM':
        return MEDIUM;
      case 'LM3':
        return LARGE_MEDIUM_THREE;
      case 'LM2':
        return LARGE_MEDIUM_TWO;
      case 'LM':
        return LARGE_MEDIUM;
      case 'L':
        return LARGE;
      case 'XL':
        return EXTRA_LARGE;
      case 'XXL':
        return VERY_EXTRA_LARGE;
      default:
        return DEFAULT;
    }
  }
};

const DEFAULT: StyleProp<TextStyle> = {
  // size: 14,
  fontSize: 14,
  lineHeight: 20,
};

// ------------------------------------------------

const VERY_EXTRA_LARGE = {
  // size: 28,
  fontSize: 28,
  lineHeight: 40,
};

// ------------------------------------------------
const EXTRA_LARGE = {
  // size: 24,
  fontSize: 24,
  lineHeight: 32,
};

// ------------------------------------------------
const LARGE = {
  // size: 22,
  fontSize: 22,
  lineHeight: 32,
};

// ------------------------------------------------

const LARGE_MEDIUM = {
  // fontSize: 20,
  fontSize: 20,
  lineHeight: 32,
};

// ------------------------------------------------

const LARGE_MEDIUM_TWO = {
  // fontSize: 18,
  fontSize: 18,
  lineHeight: 28,
};
// ------------------------------------------------
const LARGE_MEDIUM_THREE = {
  // fontSize: 16,
  fontSize: 16,
  lineHeight: 24,
};

// ------------------------------------------------

const MEDIUM = {
  // fontSize: 16,
  fontSize: 16,
  lineHeight: 24,
};

// ------------------------------------------------

const SMALL_MEDIUM = {
  // fontSize: 12,
  fontSize: 12,
  lineHeight: 20,
};

// ------------------------------------------------

const SMALL_MEDIUM_TWO = {
  // fontSize: 12,
  fontSize: 12,
  lineHeight: 20,
};

// ------------------------------------------------
const SMALL = {
  // fontSize: 10,
  fontSize: 10,
  lineHeight: 16,
};

// ------------------------------------------------

const EXTRA_SMALL = {
  // fontSize: 12,
  fontSize: 12,
  lineHeight: 20,
};

export default Text;
