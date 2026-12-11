import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { COLORS, FONTS, FONT_WEIGHTS, FONT_SIZES, SPACING } from '../theme';

// One line of red text under a form; renders nothing when there is no message.
export default function FormError({ message, testID }) {
  if (!message) return null;
  return (
    <Text testID={testID} style={styles.text}>
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    marginTop: SPACING.small * 2,
    color: COLORS.error,
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.medium,
    fontSize: FONT_SIZES.small,
    textAlign: 'center',
  },
});
