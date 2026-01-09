import { IUser, OnboardingStatus, IUpdateUserPayload, UserRole } from '../types';

const userList: IUser[] = [
    {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        emailAddress: 'john@example.com',
        onboardingStatus: OnboardingStatus.Onboarded
    },
    {
        id: 2,
        firstName: 'Jack',
        lastName: 'Jackson',
        emailAddress: 'john@example.com',
        onboardingStatus: OnboardingStatus.Onboarded
    },
    {
        id: 3,
        firstName: 'Jane',
        lastName: 'Smith',
        emailAddress: 'jane@example.com',
        onboardingStatus: OnboardingStatus.AwaitingApproval
    },
    {
        id: 4,
        firstName: 'Emily',
        lastName: 'Davis',
        emailAddress: 'emily@example.com',
        onboardingStatus: OnboardingStatus.Offboarded
    }
];

export const apiService = {
    // Mock implementation of an API call to get all users
    // In a real application, this would make an HTTP request to a backend server
    getAllUsers: (): Promise<IUser[]> => {
        return Promise.resolve([...userList]);
    },

    getCurrentUserRoles: (): Promise<UserRole[]> => {
        // Mock implementation returning a fixed set of roles
        return Promise.resolve([UserRole.Admin, UserRole.SuperAdmin]);
    },

    // Mock implementation of an API call to update a user's onboarding status
    // In a real application, this would make an HTTP request to a backend server
    updateUserOnboardingStatus: (payload: IUpdateUserPayload): Promise<IUser> => {
        const userToUpdate = userList.find((user) => user.id === payload.id);
        if (!userToUpdate) {
            return Promise.reject(new Error('User not found'));
        }
        userToUpdate.onboardingStatus = payload.onboardingStatus;
        return Promise.resolve(userToUpdate);
    }
};
