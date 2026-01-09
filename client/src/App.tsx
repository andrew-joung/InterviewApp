import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { initializeIcons } from '@fluentui/react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import './App.css';
import { AppAuthProvider } from './AppAuthContext';

// Initialize Fluent UI icons
initializeIcons();

// Create a client for Tanstack Query
const queryClient = new QueryClient();

console.log("test");
export const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <AppAuthProvider>
                <Layout>
                    <HomePage />
                </Layout>
            </AppAuthProvider>
        </QueryClientProvider>
    );
};
