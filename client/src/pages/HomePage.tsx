import { Stack, Text, DetailsList, IColumn } from '@fluentui/react';
import { useGetUsers } from '../services/userService';
import type { IUser } from '../types';
import './HomePage.css';

const columns: IColumn[] = [
    {
        key: 'firstName',
        name: 'First Name',
        fieldName: 'firstName',
        minWidth: 100
    },
    {
        key: 'lastName',
        name: 'Last Name',
        fieldName: 'lastName',
        minWidth: 100
    },
    {
        key: 'emailAddress',
        name: 'Email Address',
        fieldName: 'emailAddress',
        minWidth: 150
    },
    {
        key: 'onboardingStatus',
        name: 'Onboarding Status',
        fieldName: 'onboardingStatus',
        minWidth: 120
    }
];

export const HomePage: React.FC = () => {
    const { data: users } = useGetUsers();

    return (
        <Stack className='home-page' tokens={{ childrenGap: 20 }}>
            <Text variant='xLarge' as='h1'>
                User Onboarding
            </Text>

            <DetailsList
                items={users ?? []}
                columns={columns}
                setKey='set-key'
                layoutMode={0}
                isHeaderVisible={true}
                selectionMode={0}
            />
        </Stack>
    );
};
