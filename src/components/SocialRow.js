import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, FONT_WEIGHTS, FONT_SIZES, RADIUS, SIZES, SPACING } from '../theme';

const PROVIDERS = [
  { id: 'google', icon: require('../assets/images/google.png') },
  { id: 'facebook', icon: require('../assets/images/facebook.png') },
  { id: 'apple', icon: require('../assets/images/apple.png') },
];

// "Or continue with" and the three social tiles. Each exported PNG is the whole
// tile (grey rounded square and logo), so it is drawn at tile size. The tiles
// do nothing yet.
export default function SocialRow({ onPress }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.caption}>Or continue with</Text>
      <View style={styles.row}>
        {PROVIDERS.map((p) => (
          <Pressable
            key={p.id}
            testID={`social-${p.id}`}
            onPress={() => onPress && onPress(p.id)}
            style={({ pressed }) => pressed && styles.pressed}>
            <Image source={p.icon} style={styles.tile} resizeMode="contain" />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', marginTop: SPACING.section },
  caption: {
    color: COLORS.primary,
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.semiBold,
    fontSize: FONT_SIZES.small,
  },
  row: { flexDirection: 'row', marginTop: SPACING.small * 2, gap: SPACING.small },
  tile: {
    width: SIZES.socialWidth,
    height: SIZES.socialHeight,
    borderRadius: RADIUS.social,
  },
  pressed: { opacity: 0.7 },
});
