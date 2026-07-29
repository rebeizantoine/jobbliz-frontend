import React, { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';
import { useQueryClient } from '@tanstack/react-query';
import { useGetProfile, useUpdateProfile } from '@workspace/api-client-react';
import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function generateId() {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

export default function EditEducationScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const queryClient = useQueryClient();

  const { data: profile } = useGetProfile();
  const existing = profile?.education.find((e) => e.id === id);

  const [institution, setInstitution] = useState(existing?.institution ?? '');
  const [degree, setDegree] = useState(existing?.degree ?? '');
  const [field, setField] = useState(existing?.field ?? '');
  const [gpa, setGpa] = useState(existing?.gpa ?? '');
  const [startDate, setStartDate] = useState(existing?.startDate ?? '');
  const [endDate, setEndDate] = useState(existing?.endDate ?? '');

  const mutation = useUpdateProfile({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries();
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.back();
      },
    },
  });

  const isValid =
    institution.trim().length > 0 &&
    degree.trim().length > 0 &&
    field.trim().length > 0 &&
    startDate.trim().length > 0;

  const handleSave = () => {
    if (!profile || !isValid) return;
    const entry = {
      id: id === 'new' ? generateId() : id,
      institution: institution.trim(),
      degree: degree.trim(),
      field: field.trim(),
      ...(gpa.trim() ? { gpa: gpa.trim() } : {}),
      startDate: startDate.trim(),
      endDate: endDate.trim(),
    };

    const updatedEducation =
      id === 'new'
        ? [...profile.education, entry]
        : profile.education.map((e) => (e.id === id ? entry : e));

    mutation.mutate({ data: { ...profile, education: updatedEducation } });
  };

  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.navBar,
          {
            paddingTop: topPad + 12,
            borderBottomColor: colors.border,
            backgroundColor: colors.background,
          },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
          testID="cancel-education"
        >
          <Text style={[styles.navCancel, { color: colors.mutedForeground }]}>Cancel</Text>
        </Pressable>
        <Text style={[styles.navTitle, { color: colors.foreground }]}>
          {id === 'new' ? 'Add Education' : 'Edit Education'}
        </Text>
        <Pressable
          onPress={handleSave}
          disabled={!isValid || mutation.isPending}
          style={({ pressed }) => ({ opacity: !isValid || pressed ? 0.5 : 1 })}
          testID="save-education"
        >
          {mutation.isPending ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <Text style={[styles.navSave, { color: colors.primary }]}>Save</Text>
          )}
        </Pressable>
      </View>

      <KeyboardAwareScrollViewCompat
        style={{ flex: 1 }}
        contentContainerStyle={[styles.form, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
      >
        <Field label="Institution" required colors={colors}>
          <TextInput
            value={institution}
            onChangeText={setInstitution}
            placeholder="MIT"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
            autoCapitalize="words"
            returnKeyType="next"
            testID="input-institution"
          />
        </Field>

        <Field label="Degree" required colors={colors}>
          <TextInput
            value={degree}
            onChangeText={setDegree}
            placeholder="Bachelor of Science"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
            autoCapitalize="words"
            returnKeyType="next"
            testID="input-degree"
          />
        </Field>

        <Field label="Field of Study" required colors={colors}>
          <TextInput
            value={field}
            onChangeText={setField}
            placeholder="Computer Science"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
            autoCapitalize="words"
            returnKeyType="next"
            testID="input-field"
          />
        </Field>

        <Field label="GPA (optional)" colors={colors}>
          <TextInput
            value={gpa}
            onChangeText={setGpa}
            placeholder="3.8"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
            keyboardType="decimal-pad"
            returnKeyType="next"
            testID="input-gpa"
          />
        </Field>

        <View style={styles.row}>
          <View style={styles.half}>
            <Field label="Start Date" required colors={colors}>
              <TextInput
                value={startDate}
                onChangeText={setStartDate}
                placeholder="2018-09"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
                returnKeyType="next"
                testID="input-startDate"
              />
            </Field>
          </View>
          <View style={styles.half}>
            <Field label="End Date" colors={colors}>
              <TextInput
                value={endDate}
                onChangeText={setEndDate}
                placeholder="2022-05"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
                returnKeyType="done"
                onSubmitEditing={handleSave}
                testID="input-endDate"
              />
            </Field>
          </View>
        </View>

        {mutation.isError && (
          <Text style={[styles.errorText, { color: colors.destructive }]}>
            Failed to save. Please try again.
          </Text>
        )}
      </KeyboardAwareScrollViewCompat>
    </View>
  );
}

function Field({
  label,
  required,
  colors,
  children,
}: {
  label: string;
  required?: boolean;
  colors: ReturnType<typeof useColors>;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.mutedForeground }]}>
        {label}
        {required ? <Text style={{ color: colors.primary }}> *</Text> : null}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  navCancel: { fontSize: 16, fontFamily: 'Inter_400Regular' },
  navTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  navSave: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  form: { padding: 20, gap: 20 },
  field: { gap: 6 },
  label: { fontSize: 12, fontFamily: 'Inter_500Medium', letterSpacing: 0.5 },
  input: {
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
  },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  errorText: { fontSize: 14, fontFamily: 'Inter_400Regular', textAlign: 'center' },
});
