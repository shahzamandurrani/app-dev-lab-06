import React, { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { BORDER, COLORS, FONTS, FONT_WEIGHTS, FONT_SIZES, RADIUS, SIZES } from '../theme';

// An input whose border turns primary while it has focus.
export default function TextField({ style, onFocus, onBlur, ...props }) {
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      placeholderTextColor={COLORS.textMuted}
      {...props}
      onFocus={(e) => {
        setFocused(true);
        onFocus && onFocus(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur && onBlur(e);
      }}
      style={[styles.input, focused && styles.focused, style]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    height: SIZES.inputHeight,
    borderRadius: RADIUS.input,
    borderWidth: BORDER.input,
    borderColor: COLORS.border,
    backgroundColor: COLORS.inputBg,
    paddingHorizontal: 20,
    color: COLORS.text,
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.medium,
    fontSize: FONT_SIZES.body,
  },
  focused: { borderColor: COLORS.borderFocus },
});
