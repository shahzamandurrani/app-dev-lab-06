import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ScreenBackground from '../components/ScreenBackground';
import Avatar from '../components/Avatar';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import FormError from '../components/FormError';
import { COLORS, FONTS, FONT_WEIGHTS, FONT_SIZES, SPACING, RADIUS } from '../theme';

import { EditProfileAction } from '../Store/Actions/AuthActions/editProfileAction';
import { ClearErrorAction } from '../Store/Actions/AuthActions/signUpAction';

export default function EditProfileScreen({ navigation }) {
  const dispatch = useDispatch();
  
  const user = useSelector((state) => state.AUTH.user);
  const submitting = useSelector((state) => state.AUTH.submitting);
  const serverError = useSelector((state) => state.AUTH.error);

  const [name, setName] = useState(user?.name || '');
  const [dob, setDob] = useState(user?.dob || '');
  const [gender, setGender] = useState(user?.gender || '');
  const [formError, setFormError] = useState('');

  const clearErrors = () => {
    setFormError('');
    if (serverError) dispatch(ClearErrorAction());
  };

  const handleSave = () => {
    if (submitting) return;
    if (!name.trim()) {
      setFormError('Full name is required');
      return;
    }

    setFormError('');
    
    // Dispatch the action, passing user.email back to the server as required[cite: 14]
    dispatch(
      EditProfileAction(
        user.id,
        name,
        user.email,
        dob,
        gender,
        () => navigation.goBack(), // onSuccess: navigate back to Profile
        () => {} // onFailure: do nothing, FormError will display serverError
      )
    );
  };

  return (
    <ScreenBackground edges={['top', 'left', 'right']} contentStyle={styles.screen}>
      <Text style={styles.title}>Update Profile</Text>

      <View style={styles.header}>
        <Avatar user={user} size={80} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.form}>
          <Text style={styles.label}>Full name</Text>
          <TextField
            value={name}
            onChangeText={(val) => { setName(val); clearErrors(); }}
            placeholder="E.g. Ayesha Noor"
          />

          <Text style={styles.label}>Date of birth</Text>
          <TextField
            value={dob}
            onChangeText={(val) => { setDob(val); clearErrors(); }}
            placeholder="DD/MM/YYYY"
          />

          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderRow}>
            <SecondaryButton
              title="Male"
              onPress={() => { setGender('Male'); clearErrors(); }}
              style={[styles.genderButton, gender === 'Male' && styles.genderActive]}
              textStyle={gender === 'Male' && styles.genderActiveText}
            />
            <SecondaryButton
              title="Female"
              onPress={() => { setGender('Female'); clearErrors(); }}
              style={[styles.genderButton, gender === 'Female' && styles.genderActive]}
              textStyle={gender === 'Female' && styles.genderActiveText}
            />
          </View>
        </View>

        <FormError message={formError || serverError} />

        <View style={styles.actions}>
          <PrimaryButton 
            title={submitting ? "Saving..." : "Save"} 
            onPress={handleSave} 
            style={styles.saveBtn} 
          />
          <SecondaryButton 
            title="Cancel" 
            onPress={() => navigation.goBack()} 
            style={styles.cancelBtn} 
          />
        </View>
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingVertical: SPACING.section },
  title: {
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.bold,
    fontSize: FONT_SIZES.title,
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: SPACING.section,
  },
  header: { alignItems: 'center', marginBottom: SPACING.section },
  form: { backgroundColor: COLORS.inputBg, padding: SPACING.field, borderRadius: RADIUS.input },
  label: {
    fontFamily: FONTS.primary,
    fontWeight: FONT_WEIGHTS.semiBold,
    fontSize: FONT_SIZES.small,
    color: COLORS.text,
    marginBottom: SPACING.small,
    marginTop: SPACING.field,
  },
  genderRow: { flexDirection: 'row', gap: SPACING.field },
  genderButton: { flex: 1, backgroundColor: COLORS.white, borderColor: COLORS.divider },
  genderActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  genderActiveText: { color: COLORS.white },
  actions: { marginTop: SPACING.section * 2 },
  saveBtn: { marginBottom: SPACING.field },
  cancelBtn: { borderColor: 'transparent' },
});