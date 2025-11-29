import { COLORS } from '@/constants/color';
import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Button } from '../atoms/Button';

interface ActionButtonsProps {
    onPressNope: () => void;
    onPressLike: () => void;
    onPressSuperLike?: () => void;
    onPressRewind?: () => void;
    onPressBoost?: () => void;
    disabled?: boolean;
    likeButtonScale?: Animated.Value;
    nopeButtonScale?: Animated.Value;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
    onPressNope,
    onPressLike,
    onPressRewind,
    disabled = false,
    likeButtonScale,
    nopeButtonScale,
}) => {
    return (
        <View style={styles.container}>
            <Button
                iconName="replay"
                iconColor={COLORS.offline}
                iconLibrary="MaterialIcons"
                backgroundColor="#ffffff"
                size="small"
                onPress={onPressRewind}
                disabled={disabled}
            />

            {/* Nope Button with animation */}
            <Animated.View style={{ transform: [{ scale: nopeButtonScale || 1 }] }}>
                <Button
                    iconName="close"
                    iconColor={COLORS.nope}
                    backgroundColor="#ffffff"
                    size="large"
                    iconSize={32}
                    onPress={onPressNope}
                    disabled={disabled}
                />
            </Animated.View>

            {/* Like Button with animation */}
            <Animated.View style={{ transform: [{ scale: likeButtonScale || 1 }] }}>
                <Button
                    iconName="heart"
                    iconColor={COLORS.like}
                    backgroundColor="#ffffff"
                    size="large"
                    iconSize={32}
                    onPress={onPressLike}
                    disabled={disabled}
                />
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 30,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
    },
});