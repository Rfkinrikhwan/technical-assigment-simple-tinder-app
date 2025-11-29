import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';

type IconLibrary = 'AntDesign' | 'MaterialIcons' | 'Ionicons';

interface IconProps {
    name: string;
    size?: number;
    color?: string;
    library?: IconLibrary;
}

export const Icon: React.FC<IconProps> = ({
    name,
    size = 24,
    color = '#000',
    library = 'AntDesign',
}) => {
    switch (library) {
        case 'AntDesign':
            return <AntDesign name={name as any} size={size} color={color} />;
        case 'MaterialIcons':
            return <MaterialIcons name={name as any} size={size} color={color} />;
        case 'Ionicons':
            return <Ionicons name={name as any} size={size} color={color} />;
        default:
            return <AntDesign name={name as any} size={size} color={color} />;
    }
};