import { peopleApi } from '@/lib/endpoint';
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export const usePeople = () => {
    const currentUserId = 2;
    const queryClient = useQueryClient();

    // Get recommended people with infinite query
    const {
        data: recommendedData,
        isLoading: isLoadingRecommended,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useInfiniteQuery({
        queryKey: ['recommended', currentUserId],
        queryFn: ({ pageParam = 0 }) =>
            peopleApi.getRecommended(currentUserId, 20, pageParam),
        getNextPageParam: (lastPage, allPages) => {
            if (lastPage.data && lastPage.data.length > 0) {
                return allPages.length * 20;
            }
            return undefined;
        },
        initialPageParam: 0,
        staleTime: 1000 * 60 * 5,
    });

    // Flatten all pages into single array
    const recommendedPeople = recommendedData?.pages.flatMap(page => page.data) || [];

    // Get liked people
    const {
        data: likedData,
        isLoading: isLoadingLiked,
        refetch: refetchLiked,
    } = useQuery({
        queryKey: ['liked', currentUserId],
        queryFn: () => peopleApi.getLikedPeople(currentUserId),
        staleTime: 1000 * 60 * 5,
    });

    // Like mutation
    const likeMutation = useMutation({
        mutationFn: (likedId: number) =>
            peopleApi.likePerson(currentUserId, likedId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['liked', currentUserId] });
        },
        onError: (error) => {
            console.error('Like error:', error);
        },
    });

    // Dislike mutation
    const dislikeMutation = useMutation({
        mutationFn: (dislikedId: number) =>
            peopleApi.dislikePerson(currentUserId, dislikedId),
        onError: (error) => {
            console.error('Dislike error:', error);
        },
    });

    return {
        recommendedPeople,
        likedPeople: likedData?.data || [],
        isLoadingRecommended,
        isLoadingLiked,
        likePerson: likeMutation.mutate,
        dislikePerson: dislikeMutation.mutate,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        refetchLiked,
        isLiking: likeMutation.isPending,
        isDisliking: dislikeMutation.isPending,
    };
};