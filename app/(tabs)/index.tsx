import { Icon } from '@/components/atoms/Icon';
import { SwipeCards } from '@/components/organisms/SwipeCards';
import { COLORS } from '@/constants/color';
import { usePeople } from '@/hooks/use-people';
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen() {
  const {
    recommendedPeople,
    isLoadingRecommended,
    likePerson,
    dislikePerson,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePeople();

  const handleSwipeLeft = (person: any) => {
    console.log('Disliked:', person.name);
    dislikePerson(person.id);
  };

  const handleSwipeRight = (person: any) => {
    console.log('Liked:', person.name);
    likePerson(person.id);
  };

  const handleEndReached = () => {
    console.log('End reached, fetching more...');
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
      console.log('Fetching next page...');
    } else {
      console.log('No more pages or already fetching');
    }
  };

  if (isLoadingRecommended) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Finding people...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => console.log('Profile')}>
          <Icon name="person" library="Ionicons" size={28} color={COLORS.textLight} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Tinder</Text>

        <TouchableOpacity onPress={() => console.log('Settings')}>
          <Icon name="settings" library="Ionicons" size={28} color={COLORS.textLight} />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <SwipeCards
        people={recommendedPeople}
        onSwipeLeft={handleSwipeLeft}
        onSwipeRight={handleSwipeRight}
        onEndReached={handleEndReached}
      />

      {/* Loading indicator for pagination */}
      {isFetchingNextPage && (
        <View style={styles.paginationLoader}>
          <ActivityIndicator size="small" color={COLORS.primary} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.textLight,
  },
  paginationLoader: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 10,
    borderRadius: 20,
  },
});