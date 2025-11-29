import { Icon } from '@/components/atoms/Icon';
import { ProfileCard } from '@/components/molecules/ProfileCard';
import { COLORS, SHADOWS } from '@/constants/color';
import { usePeople } from '@/hooks/use-people';
import { Person } from '@/types';
import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function LikedScreen() {
  const { likedPeople, isLoadingLiked, refetchLiked } = usePeople();

  const renderItem = ({ item }: { item: Person }) => (
    <View style={styles.cardWrapper}>
      <ProfileCard person={item} />
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>💔</Text>
      <Text style={styles.emptyText}>No matches yet</Text>
      <Text style={styles.emptySubtext}>
        Start swiping to find your matches!
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Matches</Text>
        <TouchableOpacity onPress={() => refetchLiked()}>
          <Icon name="refresh" library="Ionicons" size={24} color={COLORS.textLight} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      {isLoadingLiked ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={likedPeople}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={renderEmpty}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  cardWrapper: {
    transform: [{ scale: 0.97 }],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 30,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingTop: 16,
    paddingBottom: 20,
  },
  card: {
    flex: 1,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: COLORS.cardBackground,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  image: {
    width: '100%',
    height: 200,
  },
  cardContent: {
    padding: 12,
  },
  infoContainer: {
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  location: {
    fontSize: 13,
    color: COLORS.textLight,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
  },
});