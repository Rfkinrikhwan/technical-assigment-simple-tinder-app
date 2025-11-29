import { COLORS } from '@/constants/color';
import React from 'react';
import {
    ActivityIndicator,
    Image,
    ImageStyle,
    StyleSheet,
    View,
} from 'react-native';

interface AvatarProps {
    uri: string;
    size?: number;
    style?: ImageStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
    uri,
    size = 50,
    style,
}) => {
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(false);

    return (
        <View
            style={[
                styles.container,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                },
                style,
            ]}
        >
            {loading && (
                <ActivityIndicator
                    size="small"
                    color={COLORS.primary}
                    style={styles.loader}
                />
            )}
            {!error ? (
                <Image
                    source={{ uri }}
                    style={[
                        styles.image,
                        {
                            width: size,
                            height: size,
                            borderRadius: size / 2,
                        },
                    ]}
                    onLoadStart={() => setLoading(true)}
                    onLoadEnd={() => setLoading(false)}
                    onError={() => {
                        setLoading(false);
                        setError(true);
                    }}
                />
            ) : (
                <View style={styles.errorContainer}>
                    <View style={styles.errorIcon} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.border,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    image: {
        resizeMode: 'cover',
    },
    loader: {
        position: 'absolute',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorIcon: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.textLight,
    },
});