import React from 'react';
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../theme';

const BG = require('../assets/images/bg.png');

// The shared backdrop for every screen: the Figma shapes image, a safe area,
// and a scroll view so the keyboard never hides a field.
// `edges` limits the safe-area padding; a tab screen drops 'bottom' because
// the tab bar already sits above the system navigation bar.
export default function ScreenBackground({ children, contentStyle, testID, edges }) {
  return (
    <ImageBackground source={BG} resizeMode="cover" style={styles.bg} testID={testID}>
      <SafeAreaView style={styles.safe} edges={edges}>
        <KeyboardAvoidingView
          style={styles.safe}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={[styles.content, contentStyle]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: COLORS.white },
  safe: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: SPACING.gutter },
});
