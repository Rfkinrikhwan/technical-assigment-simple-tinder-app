export interface Person {
    id: number;
    name: string;
    age: number;
    pictures: string[];
    location: string;
    latitude: number;
    longitude: number;
    distance?: string;
    created_at: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    meta?: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export interface LikeResponse {
    success: boolean;
    message: string;
}

export interface SwipeAction {
    type: 'like' | 'dislike';
    personId: number;
}