import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import ScreenBackground from '../components/ScreenBackground';
import Avatar from '../components/Avatar';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import { COLORS, FONTS, FONT_WEIGHTS, FONT_SIZES, SPACING, RADIUS } from '../theme';

// Import the LogoutAction you added to loginAction.js
import { LogoutAction } from '../Store/Actions/AuthActions/loginAction';

export default function ProfileScreen({ navigation }) {
  const dispatch = useDispatch();
  
  // Read the user directly from Redux[cite: 16]
  const user = useSelector((state) => state.AUTH.user);

  const handleLogout = () => {
    // Dispatching LOGOUT triggers the sessionSaga to clear AsyncStorage
    // and the AuthReducer to set user to null, returning the app to the Welcome screen[cite: 16, 17]
    dispatch(LogoutAction());
  };

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Not set';

  return (
    <ScreenBackground edges={['top', 'left', 'right']} contentStyle={styles.screen} testID="profile-screen">
      <Text style={styles.title}>Profile</Text>

      <View style={styles.header}>
        <Avatar user={user} testID="profile-avatar" />
        
        <Text style={styles.name} testID="profile-name">
          {user?.name ? user.name : 'Add your name'}
        </Text>
        
        <Text style={styles.email} testID="profile-email">
          {user?.email}
        </Text>
      </View>

      <View style={styles.card}>
        <ProfileRow label="Full name" value={user?.name} testID="profile-row-name" />
        <ProfileRow label="Email" value={user?.email} testID="profile-row-email" />
        <ProfileRow label="Date of birth" value={user?.dob} testID="profile-row-dob" />
        <ProfileRow label="Gender" value={user?.gender} testID="profile-row-gender" />
        <ProfileRow label="Member since" value={memberSince} testID="profile-row-member" noBorder />
      </View>

      <PrimaryButton
        title="Update Profile"
        onPress={() => navigation.navigate('EditProfile')}
        testID="profile-update"
        style={styles.updateButton}
      />

      <SecondaryButton
        title="Log out"
        onPress={handleLogout}
        testID="profile-logout"
        style={styles.logoutButton}
        textStyle={styles.logoutText}
      />
    </ScreenBackground>
  );
}

function ProfileRow({ label, value, testID, noBorder }) {
  return (
    <View style={[styles.row, !noBorder && styles.rowBorder]}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={value ? styles.rowValue : styles.rowEmpty} testID={testID}>
        {value ? value : 'Not set'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { paddingVertical: 40 },
  title: {
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.bold,
    fontSize: FONT_SIZES.title,
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: SPACING.section,
  },
  header: { alignItems: 'center', marginBottom: SPACING.section },
  name: {
    marginTop: SPACING.field,
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.bold,
    fontSize: FONT_SIZES.title,
    color: COLORS.text,
  },
  email: {
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.medium,
    fontSize: FONT_SIZES.body,
    color: COLORS.textMuted,
  },
  card: {
    backgroundColor: COLORS.inputBg,
    borderRadius: RADIUS.input,
    paddingHorizontal: SPACING.field,
    marginBottom: SPACING.section,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.field,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  rowLabel: {
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.medium,
    fontSize: FONT_SIZES.body,
    color: COLORS.textMuted,
  },
  rowValue: {
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.semiBold,
    fontSize: FONT_SIZES.body,
    color: COLORS.text,
  },
  rowEmpty: {
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.medium,
    fontSize: FONT_SIZES.body,
    color: COLORS.tabInactive,
  },
  updateButton: { marginTop: SPACING.small },
  logoutButton: { marginTop: SPACING.small },
  logoutText: { color: COLORS.textMuted }
});