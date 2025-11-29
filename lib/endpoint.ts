import { ApiResponse, LikeResponse, Person } from '@/types';
import { apiClient } from './client';

export const peopleApi = {
    // Get recommended people
    getRecommended: async (personId: number, perPage: number = 10, offset: number = 0) => {
        const response = await apiClient.get<ApiResponse<Person[]>>(
            '/people/recommended',
            {
                params: {
                    person_id: personId,
                    per_page: perPage,
                    offset: offset
                },
            }
        );

        return response.data;
    },

    // Like a person
    likePerson: async (likerId: number, likedId: number) => {
        const response = await apiClient.post<LikeResponse>('/people/like', {
            liker_id: likerId,
            liked_id: likedId,
        });
        return response.data;
    },

    // Dislike a person
    dislikePerson: async (likerId: number, dislikedId: number) => {
        const response = await apiClient.post<LikeResponse>('/people/dislike', {
            liker_id: likerId,
            disliked_id: dislikedId,
        });
        return response.data;
    },

    // Get liked people
    getLikedPeople: async (personId: number) => {
        const response = await apiClient.get<ApiResponse<Person[]>>(
            '/people/liked',
            {
                params: { person_id: personId },
            }
        );

        return response.data;
    },
};