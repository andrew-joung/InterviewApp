import React, { useContext, useMemo } from 'react';
import { UserRole } from './types';
import { useGetCurrentUserRoles } from './services/userService';

export interface IAppAuthContext {
    userRoles: UserRole[];
}

const AppAuthContext = React.createContext<IAppAuthContext | undefined>(undefined);

export const AppAuthProvider = (props: { children: React.ReactNode }) => {
    const { data: userRoles } = useGetCurrentUserRoles();

    const context = useMemo<IAppAuthContext>(() => {
        return {
            userRoles: userRoles ?? []
        };
    }, [userRoles]);

    return <AppAuthContext.Provider value={context}>{props.children}</AppAuthContext.Provider>;
};

export const useAppAuthContext = () => {
    const context = useContext(AppAuthContext);
    if (context === undefined) {
        throw new Error('No context for app auth found. Ensure component tree is wrapped in AppAuthProvider');
    }

    return context;
};
