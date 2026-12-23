import { CssBaseline, GlobalStyles } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import type { ReactNode } from 'react';
import { theme } from './theme';

/**
 * Global styles that complement the theme.
 *
 * The reduced-motion block mirrors the original app.css: when the user prefers
 * reduced motion, collapse all animations and transitions to near-zero.
 */
const globalStyles = (
    <GlobalStyles
        styles={{
            '@media (prefers-reduced-motion: reduce)': {
                '*': {
                    animationDuration: '0.01ms !important',
                    animationIterationCount: '1 !important',
                    transitionDuration: '0.01ms !important',
                    scrollBehavior: 'auto !important',
                },
                '*::before': {
                    animationDuration: '0.01ms !important',
                    animationIterationCount: '1 !important',
                    transitionDuration: '0.01ms !important',
                    scrollBehavior: 'auto !important',
                },
                '*::after': {
                    animationDuration: '0.01ms !important',
                    animationIterationCount: '1 !important',
                    transitionDuration: '0.01ms !important',
                    scrollBehavior: 'auto !important',
                },
            },
        }}
    />
);

/**
 * Wraps the Inertia app with the MUI theme and baseline styles.
 *
 * Used as the `withApp` option in createInertiaApp so every page render is
 * wrapped in the providers. SSR is disabled (INERTIA_SSR=false), so this is
 * client-only.
 */
export function AppProviders({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline enableColorScheme={false} />
            {globalStyles}
            {children}
        </ThemeProvider>
    );
}

export default AppProviders;
