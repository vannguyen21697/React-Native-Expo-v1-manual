import React from 'react';
import {
  ColorValue,
  Pressable,
  PressableProps,
  StyleProp,
  View,
  ViewStyle,
  StyleSheet,
  DimensionValue,
} from 'react-native';

export interface BoxProps extends PressableProps {
  row?: boolean;
  style?: StyleProp<ViewStyle>;
  radius?: number;
  flex?: number;
  p?: number;
  pt?: number;
  pb?: number;
  pl?: number;
  pr?: number;
  px?: number;
  py?: number;
  ml?: number;
  mr?: number;
  mt?: number;
  mb?: number;
  mx?: number;
  my?: number;
  m?: number;
  justify?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  align?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  self?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  w?: DimensionValue;
  h?: DimensionValue;
  color?: ColorValue;
  bColor?: ColorValue;
  topRadius?: number;
  bottomRadius?: number;
  absolute?: { top?: number; left?: number; bottom?: number; right?: number };
  overflow?: 'hidden' | 'visible' | 'scroll';
  opacity?: number;
}

const Box: React.FC<BoxProps> = props => {
  const {
    children,
    row: horizontal,
    style,
    radius: borderRadius,
    flex,
    p: padding,
    pl: paddingLeft,
    pr: paddingRight,
    pt: paddingTop,
    pb: paddingBottom,
    py: paddingVertical,
    px: paddingHorizontal,
    ml: marginLeft,
    mr: marginRight,
    mt: marginTop,
    mb: marginBottom,
    mx: marginHorizontal,
    my: marginVertical,
    m: margin,
    w: width,
    h: height,
    align: alignItems,
    justify: justifyContent,
    self: alignSelf,
    color,
    bColor: borderColor,
    topRadius: borderTopRadius,
    bottomRadius: borderBottomRadius,
    onPress,
    hitSlop,
    opacity,
    absolute,
    overflow,
    ...restProps
  } = props;

  const calculatedStyle = StyleSheet.flatten<ViewStyle>([
    !!horizontal && { flexDirection: 'row', alignItems: 'center' },
    {
      flex,
      padding,
      paddingLeft,
      paddingRight,
      paddingTop,
      paddingBottom,
      paddingVertical,
      paddingHorizontal,
      marginLeft,
      marginRight,
      marginTop,
      marginBottom,
      margin,
      borderRadius,
      marginHorizontal,
      marginVertical,
      width,
      height,
      justifyContent,
      alignSelf,
      overflow,
      backgroundColor: color,
      opacity,
    },
    // This make horizontal align center if it not configured
    !!alignItems && { alignItems },
    !!borderColor && { borderColor, borderWidth: 1 },
    !!borderTopRadius && {
      borderTopLeftRadius: borderTopRadius,
      borderTopRightRadius: borderTopRadius,
    },
    !!borderBottomRadius && {
      borderBottomLeftRadius: borderBottomRadius,
      borderBottomRightRadius: borderBottomRadius,
    },
    !!absolute && { position: 'absolute', ...absolute },
    style,
  ]);

  if (onPress) {
    return (
      <Pressable
        style={calculatedStyle}
        hitSlop={hitSlop}
        onPress={onPress}
        {...restProps}
      >
        {children}
      </Pressable>
    );
  }
  return (
    <View style={calculatedStyle} {...restProps}>
      {children as React.ReactNode}
    </View>
  );
};

export default Box;
