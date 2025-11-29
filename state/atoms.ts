import { Person } from '@/types';
import { atom } from 'recoil';

// Current user ID (in real app, this would come from authentication)
export const currentUserIdState = atom<number>({
    key: 'currentUserIdState',
    default: 1,
});

// List of recommended people
export const recommendedPeopleState = atom<Person[]>({
    key: 'recommendedPeopleState',
    default: [],
});

// List of liked people
export const likedPeopleState = atom<Person[]>({
    key: 'likedPeopleState',
    default: [],
});

// Current swipe index
export const swipeIndexState = atom<number>({
    key: 'swipeIndexState',
    default: 0,
});

// Loading state
export const isLoadingState = atom<boolean>({
    key: 'isLoadingState',
    default: false,
});