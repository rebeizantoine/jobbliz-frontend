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

export default function EditCertificationScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const queryClient = useQueryClient();

  const { data: profile } = useGetProfile();
  const existing = profile?.certifications.find((c) => c.id === id);

  const [name, setName] = useState(existing?.name ?? '');
  const [issuer, setIssuer] = useState(existing?.issuer ?? '');
  const [issueDate, setIssueDate] = useState(existing?.issueDate ?? '');
  const [expiryDate, setExpiryDate] = useState(existing?.expiryDate ?? '');
  const [credentialId, setCredentialId] = useState(existing?.credentialId ?? '');

  const mutation = useUpdateProfile({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries();
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.back();
      },
    },
  });

  const isValid = name.trim().length > 0 && issuer.trim().length > 0 && issueDate.trim().length > 0;

  const handleSave = () => {
    if (!profile || !isValid) return;
    const entry = {
      id: id === 'new' ? generateId() : id,
      name: name.trim(),
      issuer: issuer.trim(),
      issueDate: issueDate.trim(),
      ...(expiryDate.trim() ? { expiryDate: expiryDate.trim() } : {}),
      ...(credentialId.trim() ? { credentialId: credentialId.trim() } : {}),
    };

    const updatedCerts =
      id === 'new'
        ? [...profile.certifications, entry]
        : profile.certifications.map((c) => (c.id === id ? entry : c));

    mutation.mutate({ data: { ...profile, certifications: updatedCerts } });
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
          testID="cancel-certification"
        >
          <Text style={[styles.navCancel, { color: colors.mutedForeground }]}>Cancel</Text>
        </Pressable>
        <Text style={[styles.navTitle, { color: colors.foreground }]}>
          {id === 'new' ? 'Add Certification' : 'Edit Certification'}
        </Text>
        <Pressable
          onPress={handleSave}
          disabled={!isValid || mutation.isPending}
          style={({ pressed }) => ({ opacity: !isValid || pressed ? 0.5 : 1 })}
          testID="save-certification"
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
        <Field label="Certification Name" required colors={colors}>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="AWS Certified Solutions Architect"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
            autoCapitalize="words"
            returnKeyType="next"
            testID="input-cert-name"
          />
        </Field>

        <Field label="Issuing Organization" required colors={colors}>
          <TextInput
            value={issuer}
            onChangeText={setIssuer}
            placeholder="Amazon Web Services"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
            autoCapitalize="words"
            returnKeyType="next"
            testID="input-issuer"
          />
        </Field>

        <Field label="Credential ID (optional)" colors={colors}>
          <TextInput
            value={credentialId}
            onChangeText={setCredentialId}
            placeholder="ABC-123456"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
            autoCapitalize="none"
            returnKeyType="next"
            testID="input-credentialId"
          />
        </Field>

        <View style={styles.row}>
          <View style={styles.half}>
            <Field label="Issue Date" required colors={colors}>
              <TextInput
                value={issueDate}
                onChangeText={setIssueDate}
                placeholder="2023-06"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
                returnKeyType="next"
                testID="input-issueDate"
              />
            </Field>
          </View>
          <View style={styles.half}>
            <Field label="Expiry Date (optional)" colors={colors}>
              <TextInput
                value={expiryDate}
                onChangeText={setExpiryDate}
                placeholder="2026-06"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
                returnKeyType="done"
                onSubmitEditing={handleSave}
                testID="input-expiryDate"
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
