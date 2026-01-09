// Example type definitions for your application
// Add your custom types here

export interface ApiResponse<T> {
    data: T;
    status: number;
    message: string;
}

export interface PaginationParams {
    page: number;
    pageSize: number;
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}

export enum OnboardingStatus {
    Onboarded = 'Onboarded',
    Offboarded = 'Offboarded',
    AwaitingApproval = 'AwaitingApproval'
}

export enum UserRole {
    BasicUser,
    Admin,
    SuperAdmin
}

export interface IUser {
    id: number;
    firstName: string;
    lastName: string;
    emailAddress: string;
    onboardingStatus: OnboardingStatus;
}

export interface IUpdateUserPayload {
    id: number;
    onboardingStatus: OnboardingStatus;
}
