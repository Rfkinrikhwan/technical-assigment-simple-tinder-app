import { COLORS, SHADOWS } from '@/constants/color';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    Dimensions,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Person } from '../../types';
import { Icon } from '../atoms/Icon';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;
const CARD_HEIGHT = SCREEN_HEIGHT * 0.7;

interface ProfileCardProps {
    person: Person;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ person }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handleNextImage = () => {
        if (currentImageIndex < person.pictures.length - 1) {
            setCurrentImageIndex(currentImageIndex + 1);
        }
    };

    const handlePrevImage = () => {
        if (currentImageIndex > 0) {
            setCurrentImageIndex(currentImageIndex - 1);
        }
    };

    return (
        <View style={styles.card}>
            {/* Image */}
            <Image
                source={{ uri: person.pictures[currentImageIndex] }}
                style={styles.image}
                resizeMode="cover"
            />

            {/* Image indicators */}
            <View style={styles.indicatorContainer}>
                {person.pictures.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.indicator,
                            {
                                backgroundColor:
                                    index === currentImageIndex
                                        ? COLORS.textWhite
                                        : 'rgba(255,255,255,0.4)',
                            },
                        ]}
                    />
                ))}
            </View>

            {/* Touch areas for image navigation */}
            <View style={styles.touchAreas}>
                <TouchableOpacity
                    style={styles.touchLeft}
                    onPress={handlePrevImage}
                    activeOpacity={1}
                />
                <TouchableOpacity
                    style={styles.touchRight}
                    onPress={handleNextImage}
                    activeOpacity={1}
                />
            </View>

            {/* Gradient overlay */}
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.9)']}
                style={styles.gradient}
            >
                {/* Info section */}
                <View style={styles.infoContainer}>
                    <View style={styles.nameRow}>
                        <Text style={styles.name}>
                            {person.name}, {person.age}
                        </Text>
                    </View>

                    <View style={styles.locationRow}>
                        <Icon
                            name="location-on"
                            library="MaterialIcons"
                            size={16}
                            color={COLORS.textWhite}
                        />
                        <Text style={styles.location}>
                            {person.location}
                            {person.distance && ` • ${person.distance}`}
                        </Text>
                    </View>
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: SCREEN_WIDTH,
        height: CARD_HEIGHT,
        borderRadius: 20,
        backgroundColor: COLORS.cardBackground,
        overflow: 'hidden',
        ...SHADOWS.large,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    indicatorContainer: {
        position: 'absolute',
        top: 12,
        left: 12,
        right: 12,
        flexDirection: 'row',
        gap: 4,
    },
    indicator: {
        flex: 1,
        height: 3,
        borderRadius: 2,
    },
    touchAreas: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        flexDirection: 'row',
    },
    touchLeft: {
        flex: 1,
    },
    touchRight: {
        flex: 1,
    },
    gradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 200,
        justifyContent: 'flex-end',
        padding: 20,
    },
    infoContainer: {
        gap: 8,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    name: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.textWhite,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    location: {
        fontSize: 16,
        color: COLORS.textWhite,
    },
});