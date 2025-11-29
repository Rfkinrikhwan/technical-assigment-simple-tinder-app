import { Icon } from '@/components/atoms/Icon';
import { COLORS } from '@/constants/color';
import { Person } from '@/types';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    PanResponder,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { ActionButtons } from '../molecules/ActionButtons';
import { ProfileCard } from '../molecules/ProfileCard';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;

interface SwipeCardsProps {
    people: Person[];
    onSwipeLeft: (person: Person) => void;
    onSwipeRight: (person: Person) => void;
    onEndReached?: () => void;
}

export const SwipeCards: React.FC<SwipeCardsProps> = ({
    people,
    onSwipeLeft,
    onSwipeRight,
    onEndReached,
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const position = useRef(new Animated.ValueXY()).current;
    const likeOpacity = useRef(new Animated.Value(0)).current;
    const nopeOpacity = useRef(new Animated.Value(0)).current;

    // Button scale animations
    const likeButtonScale = useRef(new Animated.Value(1)).current;
    const nopeButtonScale = useRef(new Animated.Value(1)).current;

    // Swiping state to prevent double swipes
    const isSwiping = useRef(false);

    // Reset animations when index changes
    useEffect(() => {
        position.setValue({ x: 0, y: 0 });
        likeOpacity.setValue(0);
        nopeOpacity.setValue(0);

        // Reset button scales dengan animated (smooth)
        Animated.parallel([
            Animated.spring(likeButtonScale, {
                toValue: 1,
                useNativeDriver: true,
                friction: 5,
                tension: 40,
            }),
            Animated.spring(nopeButtonScale, {
                toValue: 1,
                useNativeDriver: true,
                friction: 5,
                tension: 40,
            }),
        ]).start();

        isSwiping.current = false;
    }, [currentIndex]);

    const resetPosition = () => {
        Animated.parallel([
            Animated.spring(position, {
                toValue: { x: 0, y: 0 },
                useNativeDriver: false,
                friction: 5,
            }),
            Animated.spring(likeButtonScale, {
                toValue: 1,
                useNativeDriver: true,
                friction: 5,
            }),
            Animated.spring(nopeButtonScale, {
                toValue: 1,
                useNativeDriver: true,
                friction: 5,
            }),
        ]).start();

        likeOpacity.setValue(0);
        nopeOpacity.setValue(0);
    };

    const onSwipeComplete = (direction: 'left' | 'right') => {
        if (isSwiping.current) return;
        isSwiping.current = true;

        const person = people[currentIndex];

        console.log(`Swiped ${direction}:`, person.name, 'Index:', currentIndex);

        if (direction === 'left') {
            onSwipeLeft(person);
        } else {
            onSwipeRight(person);
        }

        setTimeout(() => {
            const newIndex = currentIndex + 1;
            setCurrentIndex(newIndex);

            if (newIndex >= people.length - 2 && onEndReached) {
                onEndReached();
            }
        }, 50);
    };

    const swipeLeft = () => {
        if (currentIndex >= people.length || isSwiping.current) return;

        Animated.sequence([
            Animated.spring(nopeButtonScale, {
                toValue: 0.7,
                useNativeDriver: true,
                friction: 3,
            }),
        ]).start();

        Animated.timing(position, {
            toValue: { x: -SCREEN_WIDTH * 1.5, y: 0 },
            duration: 300,
            useNativeDriver: false,
        }).start(() => {
            onSwipeComplete('left');
        });
    };

    const swipeRight = () => {
        if (currentIndex >= people.length || isSwiping.current) return;

        Animated.sequence([
            Animated.spring(likeButtonScale, {
                toValue: 0.7,
                useNativeDriver: true,
                friction: 3,
            }),
        ]).start();

        Animated.timing(position, {
            toValue: { x: SCREEN_WIDTH * 1.5, y: 0 },
            duration: 300,
            useNativeDriver: false,
        }).start(() => {
            onSwipeComplete('right');
        });
    };

    const panResponder = useMemo(
        () =>
            PanResponder.create({
                onStartShouldSetPanResponder: () => !isSwiping.current,
                onMoveShouldSetPanResponder: () => !isSwiping.current,
                onPanResponderGrant: () => {
                    console.log('Pan started for index:', currentIndex);
                },
                onPanResponderMove: (_, gesture) => {
                    if (isSwiping.current) return;

                    position.setValue({ x: gesture.dx, y: gesture.dy });

                    // Show like/nope overlay
                    if (gesture.dx > 0) {
                        const opacity = Math.min(gesture.dx / SWIPE_THRESHOLD, 1);
                        likeOpacity.setValue(opacity);
                        nopeOpacity.setValue(0);

                        // Animate like button
                        likeButtonScale.setValue(Math.max(1 - (opacity * 0.15), 0.85));
                        nopeButtonScale.setValue(1);
                    } else if (gesture.dx < 0) {
                        const opacity = Math.min(Math.abs(gesture.dx) / SWIPE_THRESHOLD, 1);
                        nopeOpacity.setValue(opacity);
                        likeOpacity.setValue(0);

                        // Animate nope button
                        nopeButtonScale.setValue(Math.max(1 - (opacity * 0.15), 0.85));
                        likeButtonScale.setValue(1);
                    } else {
                        likeOpacity.setValue(0);
                        nopeOpacity.setValue(0);
                        likeButtonScale.setValue(1);
                        nopeButtonScale.setValue(1);
                    }
                },
                onPanResponderRelease: (_, gesture) => {
                    if (isSwiping.current) return;

                    console.log('Pan released, dx:', gesture.dx);

                    if (gesture.dx > SWIPE_THRESHOLD) {
                        swipeRight();
                    } else if (gesture.dx < -SWIPE_THRESHOLD) {
                        swipeLeft();
                    } else {
                        resetPosition();
                    }
                },
            }),
        [currentIndex]
    );

    const getCardStyle = () => {
        const rotate = position.x.interpolate({
            inputRange: [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
            outputRange: ['-30deg', '0deg', '30deg'],
        });

        return {
            ...position.getLayout(),
            transform: [{ rotate }],
        };
    };

    if (people.length === 0 || currentIndex >= people.length) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No more people to show</Text>
                <Text style={styles.emptySubtext}>Check back later!</Text>
            </View>
        );
    }

    const currentPerson = people[currentIndex];
    const nextPerson = people[currentIndex + 1];

    return (
        <View style={styles.container}>
            {/* Cards stack */}
            <View style={styles.cardsContainer}>
                {nextPerson && (
                    <View
                        key={`next-${nextPerson.id}-${currentIndex + 1}`}
                        style={[styles.cardWrapper, styles.nextCard]}
                    >
                        <ProfileCard person={nextPerson} />
                    </View>
                )}

                {/* Current card (top) */}
                {currentPerson && (
                    <Animated.View
                        key={`current-${currentPerson.id}-${currentIndex}`}
                        style={[styles.cardWrapper, getCardStyle()]}
                        {...panResponder.panHandlers}
                    >
                        <View style={{ transform: [{ scale: 0.96 }] }}>
                            <ProfileCard person={currentPerson} />
                        </View>

                        {/* Like overlay */}
                        <Animated.View
                            style={[
                                styles.overlay,
                                styles.likeOverlay,
                                { opacity: likeOpacity },
                            ]}
                            pointerEvents="none"
                        >
                            <Icon
                                name="heart"
                                library="Ionicons"
                                size={100}
                                color={COLORS.like}
                            />
                        </Animated.View>

                        {/* Nope overlay */}
                        <Animated.View
                            style={[
                                styles.overlay,
                                styles.nopeOverlay,
                                { opacity: nopeOpacity },
                            ]}
                            pointerEvents="none"
                        >
                            <Icon
                                name="close"
                                library="Ionicons"
                                size={100}
                                color={COLORS.nope}
                            />
                        </Animated.View>
                    </Animated.View>
                )}
            </View>

            {/* Action buttons with animation */}
            <ActionButtons
                onPressNope={swipeLeft}
                onPressLike={swipeRight}
                disabled={currentIndex >= people.length}
                likeButtonScale={likeButtonScale}
                nopeButtonScale={nopeButtonScale}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    cardsContainer: {
        flex: 1,
    },
    cardWrapper: {
        position: 'absolute',
    },
    nextCard: {
        opacity: 0.5,
        transform: [{ scale: 0.95 }],
    },
    overlay: {
        position: 'absolute',
        top: 100,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    likeOverlay: {
        left: 40,
        transform: [{ rotate: '20deg' }],
    },
    nopeOverlay: {
        right: 40,
        transform: [{ rotate: '-20deg' }],
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 16,
        color: COLORS.textLight,
    },
});