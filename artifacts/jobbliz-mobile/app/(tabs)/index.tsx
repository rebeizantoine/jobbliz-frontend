import React, { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Feather } from '@expo/vector-icons';
import { useQueryClient } from '@tanstack/react-query';
import { useGetProfile, useUpdateProfile } from '@workspace/api-client-react';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Platform_ = 'linkedin' | 'github';

function StatCard({
  icon,
  label,
  count,
  colors,
  onPress,
}: {
  icon: string;
  label: string;
  count: number;
  colors: ReturnType<typeof useColors>;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.statCard,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <Feather name={icon as any} size={20} color={colors.primary} />
      <Text style={[styles.statCount, { color: colors.foreground }]}>{count}</Text>
      <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </Pressable>
  );
}

function SocialLinkRow({
  platform,
  value,
  onChange,
  colors,
}: {
  platform: Platform_;
  value: string;
  onChange: (val: string) => void;
  colors: ReturnType<typeof useColors>;
}) {
  const icon = platform === 'linkedin' ? 'linkedin' : 'github';
  const placeholder =
    platform === 'linkedin' ? 'linkedin.com/in/yourname' : 'github.com/yourname';
  return (
    <View style={styles.socialRow}>
      <Feather name={icon as any} size={18} color={colors.mutedForeground} style={styles.socialIcon} />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        style={[
          styles.socialInput,
          { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border },
        ]}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        testID={`input-${platform}`}
      />
    </View>
  );
}

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();

  const { data: profile, isLoading, isError, refetch } = useGetProfile();

  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');
  const [socialDirty, setSocialDirty] = useState(false);
  const [socialInitialized, setSocialInitialized] = useState(false);

  // Initialize social fields once data arrives
  React.useEffect(() => {
    if (profile && !socialInitialized) {
      const li = profile.socialLinks.find((s) => s.platform === 'linkedin')?.url ?? '';
      const gh = profile.socialLinks.find((s) => s.platform === 'github')?.url ?? '';
      setLinkedin(li);
      setGithub(gh);
      setSocialInitialized(true);
    }
  }, [profile, socialInitialized]);

  const mutation = useUpdateProfile({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries();
        setSocialDirty(false);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      },
    },
  });

  const handleSaveSocial = () => {
    if (!profile) return;
    const links = [];
    if (linkedin.trim()) links.push({ platform: 'linkedin' as const, url: linkedin.trim() });
    if (github.trim()) links.push({ platform: 'github' as const, url: github.trim() });
    mutation.mutate({ data: { ...profile, socialLinks: links } });
  };

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 34 + 50 : insets.bottom + 50;

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Feather name="wifi-off" size={32} color={colors.mutedForeground} />
        <Text style={[styles.errorText, { color: colors.foreground }]}>Could not load profile</Text>
        <Pressable onPress={() => refetch()} style={[styles.retryBtn, { borderColor: colors.border }]}>
          <Text style={{ color: colors.primary, fontFamily: 'Inter_500Medium' }}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  const workCount = profile?.workExperience.length ?? 0;
  const eduCount = profile?.education.length ?? 0;
  const skillCount = profile?.skills.length ?? 0;
  const certCount = profile?.certifications.length ?? 0;
  const totalItems = workCount + eduCount + skillCount + certCount;
  const maxItems = 12; // rough "complete" target
  const completionPct = Math.min(100, Math.round((totalItems / maxItems) * 100));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: topPad + 16,
            backgroundColor: colors.background,
          },
        ]}
      >
        <View>
          <Text style={[styles.wordmark, { color: colors.primary }]}>JobBliz</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Your career profile</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Completion card */}
        <View style={[styles.completionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.completionRow}>
            <Text style={[styles.completionLabel, { color: colors.foreground }]}>Profile strength</Text>
            <Text style={[styles.completionPct, { color: colors.primary }]}>{completionPct}%</Text>
          </View>
          <View style={[styles.progressTrack, { backgroundColor: colors.muted }]}>
            <View
              style={[
                styles.progressFill,
                { backgroundColor: colors.primary, width: `${completionPct}%` as any },
              ]}
            />
          </View>
          <Text style={[styles.completionHint, { color: colors.mutedForeground }]}>
            {completionPct < 100
              ? `Add more experiences, skills, and certifications to strengthen your profile`
              : `Your profile is complete!`}
          </Text>
        </View>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          <StatCard
            icon="briefcase"
            label="Experience"
            count={workCount}
            colors={colors}
            onPress={() => router.push('/(tabs)/experience')}
          />
          <StatCard
            icon="book-open"
            label="Education"
            count={eduCount}
            colors={colors}
            onPress={() => router.push('/(tabs)/education')}
          />
          <StatCard
            icon="star"
            label="Skills"
            count={skillCount}
            colors={colors}
            onPress={() => router.push('/(tabs)/skills')}
          />
          <StatCard
            icon="award"
            label="Certs"
            count={certCount}
            colors={colors}
            onPress={() => router.push('/(tabs)/certifications')}
          />
        </View>

        {/* Social links */}
        <View style={[styles.section, { borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>SOCIAL LINKS</Text>
          <SocialLinkRow
            platform="linkedin"
            value={linkedin}
            onChange={(v) => { setLinkedin(v); setSocialDirty(true); }}
            colors={colors}
          />
          <SocialLinkRow
            platform="github"
            value={github}
            onChange={(v) => { setGithub(v); setSocialDirty(true); }}
            colors={colors}
          />
          {socialDirty && (
            <Pressable
              onPress={handleSaveSocial}
              disabled={mutation.isPending}
              style={({ pressed }) => [
                styles.saveBtn,
                { backgroundColor: colors.primary, opacity: pressed || mutation.isPending ? 0.7 : 1 },
              ]}
              testID="save-social"
            >
              {mutation.isPending ? (
                <ActivityIndicator size="small" color={colors.primaryForeground} />
              ) : (
                <Text style={[styles.saveBtnText, { color: colors.primaryForeground }]}>Save</Text>
              )}
            </Pressable>
          )}
          {mutation.isError && (
            <Text style={[styles.errorHint, { color: colors.destructive }]}>
              Failed to save social links
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  wordmark: {
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -1,
  },
  subtitle: { fontSize: 13, fontFamily: 'Inter_400Regular', marginTop: 2 },
  scroll: { paddingHorizontal: 16, gap: 20 },

  completionCard: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
    gap: 12,
  },
  completionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  completionLabel: { fontSize: 15, fontFamily: 'Inter_600SemiBold' },
  completionPct: { fontSize: 15, fontFamily: 'Inter_700Bold' },
  progressTrack: {
    height: 5,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 3 },
  completionHint: { fontSize: 12, fontFamily: 'Inter_400Regular' },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statCard: {
    flex: 1,
    minWidth: '44%',
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    alignItems: 'center',
    gap: 6,
  },
  statCount: { fontSize: 26, fontFamily: 'Inter_700Bold' },
  statLabel: { fontSize: 12, fontFamily: 'Inter_400Regular' },

  section: {
    gap: 12,
    paddingBottom: 4,
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1,
  },
  socialRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  socialIcon: { width: 24 },
  socialInput: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
  },
  saveBtn: {
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: { fontSize: 15, fontFamily: 'Inter_600SemiBold' },
  errorHint: { fontSize: 13, fontFamily: 'Inter_400Regular', textAlign: 'center' },
  errorText: { fontSize: 16, fontFamily: 'Inter_500Medium' },
  retryBtn: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
});
