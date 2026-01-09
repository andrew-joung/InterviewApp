import type { ReactNode } from 'react';
import { Stack } from '@fluentui/react';
import './Layout.css';

interface LayoutProps {
    children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <Stack className='layout-container' verticalFill>
            <Stack className='layout-header' horizontal>
                <h1>Interview App</h1>
            </Stack>
            <Stack className='layout-content' grow>
                {children}
            </Stack>
            <Stack className='layout-footer'>
                <p>React + TypeScript + Vite + Fluent UI + Tanstack Query</p>
            </Stack>
        </Stack>
    );
};
