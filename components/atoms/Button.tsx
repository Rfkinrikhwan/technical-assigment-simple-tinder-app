import { COLORS, SHADOWS } from '@/constants/color';
import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    TouchableOpacityProps
} from 'react-native';
import { Icon } from './Icon';

interface ButtonProps extends TouchableOpacityProps {
    iconName: string;
    iconLibrary?: 'AntDesign' | 'MaterialIcons' | 'Ionicons';
    iconSize?: number;
    iconColor?: string;
    backgroundColor?: string;
    size?: 'small' | 'medium' | 'large';
}

export const Button: React.FC<ButtonProps> = ({
    iconName,
    iconLibrary = 'AntDesign',
    iconSize,
    iconColor = COLORS.textWhite,
    backgroundColor = COLORS.primary,
    size = 'medium',
    style,
    ...props
}) => {
    const buttonSize = size === 'small' ? 48 : size === 'medium' ? 60 : 70;
    const defaultIconSize = size === 'small' ? 20 : size === 'medium' ? 24 : 28;

    return (
        <TouchableOpacity
            style={[
                styles.button,
                {
                    backgroundColor,
                    width: buttonSize,
                    height: buttonSize,
                    borderRadius: buttonSize / 2,
                },
                style,
            ]}
            activeOpacity={0.7}
            {...props}
        >
            <Icon
                name={iconName}
                library={iconLibrary}
                size={iconSize || defaultIconSize}
                color={iconColor}
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.medium,
    },
});