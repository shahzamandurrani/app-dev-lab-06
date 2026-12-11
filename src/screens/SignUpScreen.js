import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ScreenBackground from '../components/ScreenBackground';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import SocialRow from '../components/SocialRow';
import FormError from '../components/FormError';
import { SignUpAction, ClearErrorAction } from '../Store/Actions/AuthActions/signUpAction';
import { isEmail } from '../lib/validate';
import { COLORS, FONTS, FONT_WEIGHTS, FONT_SIZES, SPACING } from '../theme';

export default function SignUpScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  // Two kinds of error, one line to show them in: this one is what the form
  // itself rejected, before any request went out.
  const [formError, setFormError] = useState('');
  const dispatch = useDispatch();
  // ...and this one is what the server said. It lives in the store because the
  // saga is what heard it.
  const serverError = useSelector((state) => state.AUTH.error);
  const submitting = useSelector((state) => state.AUTH.submitting);

  useEffect(() => {
    dispatch(ClearErrorAction());
  }, [dispatch]);

  // Editing a field answers whichever error is on screen, so both go.
  const clearErrors = () => {
    setFormError('');
    if (serverError) dispatch(ClearErrorAction());
  };

  // The three checks below answer instantly and save a round trip. The server
  // re-checks everything anyway, and an email already in use can only be found
  // out by asking it.
  const submit = () => {
    if (submitting) return;
    if (!isEmail(email)) return setFormError('Enter a valid email');
    if (password.length < 6) return setFormError('Password must be at least 6 characters');
    if (password !== confirm) return setFormError('Passwords do not match');
    setFormError('');
    // Nothing is awaited. The saga does the call and puts the new user in the
    // store; App.js is watching that and swaps the screen on its own.
    return dispatch(SignUpAction(email, password));
  };

  return (
    <ScreenBackground testID="signup-screen" contentStyle={styles.content}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>
        Create an account so you can explore all the existing jobs
      </Text>

      <View style={styles.form}>
        <TextField
          testID="signup-email"
          placeholder="Email"
          value={email}
          onChangeText={(value) => {
            setEmail(value);
            clearErrors();
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <TextField
          testID="signup-password"
          placeholder="Password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            clearErrors();
          }}
          secureTextEntry
          style={styles.gap}
        />
        <TextField
          testID="signup-confirm"
          placeholder="Confirm Password"
          value={confirm}
          onChangeText={(value) => {
            setConfirm(value);
            clearErrors();
          }}
          secureTextEntry
          style={styles.gap}
        />
      </View>

      <FormError testID="signup-error" message={formError || serverError} />

      <PrimaryButton
        testID="signup-submit"
        title={submitting ? 'Creating account…' : 'Sign up'}
        style={styles.submit}
        onPress={submit}
      />

      <SocialRow />
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: SPACING.section * 2 },
  title: {
    color: COLORS.primary,
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.bold,
    fontSize: FONT_SIZES.title,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: SPACING.small,
    color: COLORS.text,
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.semiBold,
    fontSize: FONT_SIZES.small,
    textAlign: 'center',
    paddingHorizontal: SPACING.section,
  },
  form: { marginTop: SPACING.section * 2 },
  gap: { marginTop: SPACING.field },
  submit: { marginTop: SPACING.section * 1.5 },
});
