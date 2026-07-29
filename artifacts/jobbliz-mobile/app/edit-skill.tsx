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

const CATEGORIES = ['Technical', 'Design', 'Soft Skills', 'Languages', 'Tools', 'Other'];

export default function EditSkillScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const queryClient = useQueryClient();

  const { data: profile } = useGetProfile();
  const existing = profile?.skills.find((s) => s.id === id);

  const [name, setName] = useState(existing?.name ?? '');
  const [category, setCategory] = useState(existing?.category ?? CATEGORIES[0]);

  const mutation = useUpdateProfile({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries();
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.back();
      },
    },
  });

  const isValid = name.trim().length > 0;

  const handleSave = () => {
    if (!profile || !isValid) return;
    const entry = {
      id: id === 'new' ? generateId() : id,
      name: name.trim(),
      category,
    };

    const updatedSkills =
      id === 'new'
        ? [...profile.skills, entry]
        : profile.skills.map((s) => (s.id === id ? entry : s));

    mutation.mutate({ data: { ...profile, skills: updatedSkills } });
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
          testID="cancel-skill"
        >
          <Text style={[styles.navCancel, { color: colors.mutedForeground }]}>Cancel</Text>
        </Pressable>
        <Text style={[styles.navTitle, { color: colors.foreground }]}>
          {id === 'new' ? 'Add Skill' : 'Edit Skill'}
        </Text>
        <Pressable
          onPress={handleSave}
          disabled={!isValid || mutation.isPending}
          style={({ pressed }) => ({ opacity: !isValid || pressed ? 0.5 : 1 })}
          testID="save-skill"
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
        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            Skill Name <Text style={{ color: colors.primary }}>*</Text>
          </Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. TypeScript"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border }]}
            autoCapitalize="words"
            returnKeyType="done"
            onSubmitEditing={handleSave}
            testID="input-skill-name"
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>Category</Text>
          <View style={styles.chips}>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                onPress={() => setCategory(cat)}
                style={({ pressed }) => [
                  styles.catChip,
                  {
                    backgroundColor: category === cat ? colors.primary : colors.muted,
                    borderColor: category === cat ? colors.primary : colors.border,
                    opacity: pressed ? 0.75 : 1,
                  },
                ]}
                testID={`category-${cat}`}
              >
                <Text
                  style={[
                    styles.catChipText,
                    { color: category === cat ? colors.primaryForeground : colors.foreground },
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            ))}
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
  form: { padding: 20, gap: 24 },
  field: { gap: 10 },
  label: { fontSize: 12, fontFamily: 'Inter_500Medium', letterSpacing: 0.5 },
  input: {
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  catChipText: { fontSize: 13, fontFamily: 'Inter_500Medium' },
  errorText: { fontSize: 14, fontFamily: 'Inter_400Regular', textAlign: 'center' },
});
