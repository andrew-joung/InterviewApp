import { 
    useMutation, 
    useQuery, 
    //useQueryClient 
} from '@tanstack/react-query';
import { apiService } from './api-client';
import { IUpdateUserPayload, IUser, UserRole } from '../types';

export const queryKeys = {
    users: ['users'],
    currentUserRoles: ['currentUserRoles']
};

export const useGetUsers = () => {
    return useQuery<IUser[]>({
        queryKey: queryKeys.users,
        queryFn: () => apiService.getAllUsers()
    });
};

export const useGetCurrentUserRoles = () => {
    return useQuery<UserRole[]>({
        queryKey: queryKeys.currentUserRoles,
        queryFn: () => apiService.getCurrentUserRoles()
    });
};

export const useUpdateUserOnboardingStatus = () => {
    //const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: IUpdateUserPayload) => apiService.updateUserOnboardingStatus(payload),
        onSuccess: () => {}
    });
};
