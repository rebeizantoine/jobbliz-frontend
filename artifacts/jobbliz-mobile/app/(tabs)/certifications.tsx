import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Feather } from '@expo/vector-icons';
import { useQueryClient } from '@tanstack/react-query';
import { useGetProfile, useUpdateProfile } from '@workspace/api-client-react';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Certification = {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
};

function CertCard({
  item,
  onEdit,
  onDelete,
}: {
  item: Certification;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onEdit}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.75 : 1,
        },
      ]}
      testID={`cert-card-${item.id}`}
    >
      <View style={styles.cardHeader}>
        <View style={styles.cardMeta}>
          <Text style={[styles.certName, { color: colors.foreground }]} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={[styles.certIssuer, { color: colors.primary }]} numberOfLines={1}>
            {item.issuer}
          </Text>
          <Text style={[styles.certDates, { color: colors.mutedForeground }]}>
            Issued {item.issueDate}
            {item.expiryDate ? `  ·  Expires ${item.expiryDate}` : ''}
          </Text>
          {item.credentialId ? (
            <Text style={[styles.credId, { color: colors.mutedForeground }]}>
              ID: {item.credentialId}
            </Text>
          ) : null}
        </View>
        <Pressable
          onPress={onDelete}
          hitSlop={12}
          style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
          testID={`delete-cert-${item.id}`}
        >
          <Feather name="trash-2" size={16} color={colors.mutedForeground} />
        </Pressable>
      </View>
    </Pressable>
  );
}

function EmptyState({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <View style={styles.empty}>
      <Feather name="award" size={40} color={colors.mutedForeground} />
      <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No certifications yet</Text>
      <Text style={[styles.emptyBody, { color: colors.mutedForeground }]}>
        Tap + to add a certification you've earned
      </Text>
    </View>
  );
}

export default function CertificationsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();

  const { data: profile, isLoading, isError, refetch } = useGetProfile();

  const mutation = useUpdateProfile({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries();
      },
    },
  });

  const handleDelete = useCallback(
    (id: string) => {
      if (!profile) return;
      Alert.alert('Remove Certification', 'Delete this certification?', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            mutation.mutate({
              data: {
                ...profile,
                certifications: profile.certifications.filter((c) => c.id !== id),
              },
            });
          },
        },
      ]);
    },
    [profile, mutation]
  );

  const handleAdd = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: '/edit-certification', params: { id: 'new' } });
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
        <Pressable
          onPress={() => refetch()}
          style={[styles.retryBtn, { borderColor: colors.border }]}
        >
          <Text style={{ color: colors.primary, fontFamily: 'Inter_500Medium' }}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  const items = profile?.certifications ?? [];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: topPad + 16,
            borderBottomColor: colors.border,
            backgroundColor: colors.background,
          },
        ]}
      >
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Certifications</Text>
        <Pressable
          onPress={handleAdd}
          style={({ pressed }) => [
            styles.addBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
          ]}
          testID="add-certification"
        >
          <Feather name="plus" size={18} color={colors.primaryForeground} />
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CertCard
            item={item}
            onEdit={() =>
              router.push({ pathname: '/edit-certification', params: { id: item.id } })
            }
            onDelete={() => handleDelete(item.id)}
          />
        )}
        ListEmptyComponent={<EmptyState colors={colors} />}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: bottomPad },
          items.length === 0 && styles.listEmpty,
        ]}
        scrollEnabled={items.length > 0}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: { fontSize: 28, fontFamily: 'Inter_700Bold', letterSpacing: -0.5 },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: { padding: 16, gap: 12 },
  listEmpty: { flex: 1 },
  card: {
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  cardMeta: { flex: 1, gap: 2 },
  certName: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  certIssuer: { fontSize: 14, fontFamily: 'Inter_500Medium' },
  certDates: { fontSize: 12, fontFamily: 'Inter_400Regular', marginTop: 2 },
  credId: { fontSize: 11, fontFamily: 'Inter_400Regular', marginTop: 2 },
  empty: { alignItems: 'center', justifyContent: 'center', gap: 12, paddingTop: 80 },
  emptyTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  emptyBody: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  errorText: { fontSize: 16, fontFamily: 'Inter_500Medium' },
  retryBtn: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
});
