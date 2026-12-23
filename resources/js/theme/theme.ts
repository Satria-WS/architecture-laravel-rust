import { createTheme, type PaletteColorOptions, type Shadows, type ThemeOptions } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// Module augmentation: custom typography variant for monospace text
// (dates, pagination numbers, error codes) — mirrors the old font-mono utility.
declare module '@mui/material/styles' {
    interface TypographyVariants {
        mono: CSSProperties;
    }

    interface TypographyVariantsOptions {
        mono?: CSSProperties;
    }
}

/**
 * Central design system for the app (see design-system/app-crud/MASTER.md).
 *
 * All colors, typography, spacing, shadows, radii, and transitions live here.
 * Components must not hardcode colors or sizes — they consume theme tokens.
 */

// Module augmentation: custom palette colors used across the app.
declare module '@mui/material/styles' {
    interface PaletteColor {
        /** Softer tint used for badges and subtle backgrounds. */
        soft?: string;
    }

    interface Palette {
        /** Orange brand accent (CTAs, highlights). */
        accent: PaletteColor;
        /** Muted blue-gray surface (chips, subtle fills). */
        muted: PaletteColor;
    }

    interface PaletteOptions {
        accent?: PaletteColorOptions;
        muted?: PaletteColorOptions;
    }
}

// Full 25-entry shadow tuple (MUI requires exactly 25 entries).
// Plan §3.3 mapping: [1]=sm, [2]=md, [6]=lg, [12]=xl (from app.css).
const shadows: Shadows = [
    'none', // 0
    '0 1px 2px 0 rgb(0 0 0 / 0.05)', // 1 = sm
    '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)', // 2 = md
    'none', // 3
    'none', // 4
    'none', // 5
    '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', // 6 = lg
    'none', // 7
    'none', // 8
    'none', // 9
    'none', // 10
    'none', // 11
    '0 20px 25px -5px rgb(0 0 0 / 0.15), 0 8px 10px -6px rgb(0 0 0 / 0.1)', // 12 = xl
    'none', // 13
    'none', // 14
    'none', // 15
    'none', // 16
    'none', // 17
    'none', // 18
    'none', // 19
    'none', // 20
    'none', // 21
    'none', // 22
    'none', // 23
    'none', // 24
];

const themeOptions: ThemeOptions = {
    palette: {
        mode: 'light',
        primary: {
            main: '#2563EB',
            light: '#3B82F6',
            dark: '#1D4ED8',
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#3B82F6',
            light: '#60A5FA',
            dark: '#2563EB',
            contrastText: '#FFFFFF',
        },
        error: {
            main: '#DC2626',
            light: '#EF4444',
            dark: '#B91C1C',
            contrastText: '#FFFFFF',
        },
        success: {
            main: '#15803D',
            light: '#22C55E',
            dark: '#166534',
            contrastText: '#FFFFFF',
        },
        warning: {
            main: '#B45309',
            light: '#F59E0B',
            dark: '#92400E',
            contrastText: '#FFFFFF',
        },
        info: {
            main: '#2563EB',
            light: '#3B82F6',
            dark: '#1D4ED8',
            contrastText: '#FFFFFF',
        },
        // Orange brand accent — black text for 5.92:1 contrast (MASTER.md).
        accent: {
            main: '#EA580C',
            light: '#FB923C',
            dark: '#C2410C',
            contrastText: '#000000',
        },
        // Muted blue-gray for subtle surfaces and chips.
        muted: {
            main: '#E9EFF8',
            light: '#F1F5F9',
            dark: '#CBD5E1',
            contrastText: '#1E293B',
        },
        background: {
            default: '#F8FAFC',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#1E293B',
            secondary: '#475569',
            disabled: '#94A3B8',
        },
        divider: '#E2E8F0',
        action: {
            hover: 'rgb(226 232 240 / 0.5)',
            selected: 'rgb(37 99 235 / 0.08)',
        },
    },
    shape: {
        borderRadius: 8,
    },
    typography: {
        fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
        h1: {
            fontSize: '2rem',
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
        },
        h2: {
            fontSize: '1.5rem',
            fontWeight: 600,
            lineHeight: 1.3,
            letterSpacing: '-0.01em',
        },
        h3: {
            fontSize: '1.25rem',
            fontWeight: 600,
            lineHeight: 1.4,
        },
        h4: {
            fontSize: '1.125rem',
            fontWeight: 600,
            lineHeight: 1.4,
        },
        h5: {
            fontSize: '1rem',
            fontWeight: 600,
            lineHeight: 1.5,
        },
        h6: {
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: 1.5,
        },
        body1: {
            fontSize: '1rem',
            lineHeight: 1.6,
        },
        body2: {
            fontSize: '0.875rem',
            lineHeight: 1.6,
        },
        button: {
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: 1.75,
            textTransform: 'none',
        },
        caption: {
            fontSize: '0.75rem',
            lineHeight: 1.5,
        },
        overline: {
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
        },
        mono: {
            fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: '0.75rem',
            fontWeight: 500,
            lineHeight: 1.5,
        },
    },
    shadows,
    transitions: {
        duration: {
            shortest: 100,
            shorter: 150,
            short: 200,
            standard: 200,
            complex: 300,
            enteringScreen: 200,
            leavingScreen: 150,
        },
        easing: {
            easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
            easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
            easeIn: 'cubic-bezier(0.4, 1, 1, 1)',
            sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
        },
    },
    // MASTER.md: visible focus ring on keyboard navigation (2px #2563EB, 2px offset).
    focusVisible: true,
    motion: {
        reducedMotion: 'system',
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
                    WebkitFontSmoothing: 'antialiased',
                    MozOsxFontSmoothing: 'grayscale',
                    // Radial gradient wash from the original design (app.css).
                    backgroundImage:
                        'radial-gradient(60rem 40rem at 100% -10%, rgb(37 99 235 / 0.08), transparent 60%), radial-gradient(50rem 35rem at -10% 110%, rgb(234 88 12 / 0.06), transparent 60%)',
                    backgroundAttachment: 'fixed',
                },
            },
        },
        MuiButtonBase: {
            styleOverrides: {
                root: {
                    '&.Mui-focusVisible': {
                        outline: '2px solid #2563EB',
                        outlineOffset: '2px',
                    },
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    fontWeight: 600,
                    textTransform: 'none',
                    boxShadow: shadows[2],
                    transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        boxShadow: shadows[6],
                        transform: 'translateY(-1px)',
                    },
                    '&:active': {
                        boxShadow: shadows[2],
                        transform: 'translateY(0)',
                    },
                    '@media (prefers-reduced-motion: reduce)': {
                        transition: 'none',
                        '&:hover': {
                            transform: 'none',
                        },
                        '&:active': {
                            transform: 'none',
                        },
                    },
                },
                sizeSmall: {
                    padding: '6px 12px',
                },
                sizeMedium: {
                    padding: '10px 24px',
                },
                sizeLarge: {
                    padding: '12px 24px',
                },
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                },
            },
        },
        MuiCard: {
            defaultProps: {
                elevation: 0,
                variant: 'outlined',
            },
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    borderColor: '#E2E8F0',
                    padding: 24,
                    transition: 'border-color 200ms cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        borderColor: '#CBD5E1',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
        MuiTextField: {
            defaultProps: {
                variant: 'outlined',
                size: 'medium',
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    backgroundColor: '#FFFFFF',
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#E2E8F0',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#CBD5E1',
                    },
                    '&.Mui-focused': {
                        boxShadow: '0 0 0 3px #2563EB20',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#2563EB',
                        borderWidth: 2,
                    },
                    '&.Mui-error .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#DC2626',
                    },
                },
                input: {
                    padding: '12px 14px',
                },
            },
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    color: '#475569',
                    '&.Mui-focused': {
                        color: '#2563EB',
                    },
                },
            },
        },
        MuiFormHelperText: {
            styleOverrides: {
                root: {
                    marginLeft: 0,
                    marginRight: 0,
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    borderRadius: 16,
                    boxShadow: shadows[12],
                    maxWidth: 500,
                },
                paperFullWidth: {
                    maxWidth: 500,
                },
            },
        },
        MuiDialogTitle: {
            styleOverrides: {
                root: {
                    fontSize: '1.125rem',
                    fontWeight: 600,
                },
            },
        },
        MuiDialogContent: {
            styleOverrides: {
                root: {
                    '&:first-of-type': {
                        paddingTop: 8,
                    },
                },
            },
        },
        MuiDialogActions: {
            styleOverrides: {
                root: {
                    padding: 24,
                    gap: 12,
                },
            },
        },
        MuiBackdrop: {
            styleOverrides: {
                root: {
                    backgroundColor: 'rgb(15 23 42 / 0.5)',
                    backdropFilter: 'blur(4px)',
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: 'rgb(255 255 255 / 0.75)',
                    backdropFilter: 'blur(16px)',
                    borderBottom: '1px solid #E2E8F0',
                    color: '#1E293B',
                    boxShadow: 'none',
                },
            },
        },
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    backgroundColor: 'rgb(255 255 255 / 0.75)',
                    backdropFilter: 'blur(16px)',
                    borderRight: '1px solid #E2E8F0',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 6,
                    fontWeight: 500,
                },
                sizeSmall: {
                    height: 24,
                    fontSize: '0.75rem',
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    '&.Mui-selected': {
                        backgroundColor: 'rgb(37 99 235 / 0.08)',
                        '&:hover': {
                            backgroundColor: 'rgb(37 99 235 / 0.12)',
                        },
                        '&.Mui-focusVisible': {
                            backgroundColor: 'rgb(37 99 235 / 0.12)',
                        },
                    },
                },
            },
        },
        MuiDivider: {
            styleOverrides: {
                root: {
                    borderColor: '#E2E8F0',
                },
            },
        },
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    borderRadius: 6,
                    fontSize: '0.75rem',
                },
            },
        },
        MuiCircularProgress: {
            styleOverrides: {
                root: {
                    color: '#2563EB',
                },
            },
        },
        MuiLink: {
            styleOverrides: {
                root: {
                    color: '#2563EB',
                    textDecoration: 'none',
                    '&:hover': {
                        textDecoration: 'underline',
                    },
                },
            },
        },
        MuiPaginationItem: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    '&.Mui-selected': {
                        backgroundColor: '#2563EB',
                        color: '#FFFFFF',
                        '&:hover': {
                            backgroundColor: '#1D4ED8',
                        },
                    },
                },
            },
        },
    },
};

export const theme = createTheme(themeOptions);

export default theme;
