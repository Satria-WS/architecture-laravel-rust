import { Head, router, usePage } from '@inertiajs/react';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import Inventory2Outlined from '@mui/icons-material/Inventory2Outlined';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import LogoutOutlined from '@mui/icons-material/LogoutOutlined';
import MenuOutlined from '@mui/icons-material/MenuOutlined';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useState, type ReactNode } from 'react';

import type { SharedProps } from '../../types/shared-props';
import { FlashToasts } from '../flash-toasts';

interface AppShellProps {
    title: string;
    children: ReactNode;
}

export function AppShell({ title, children }: AppShellProps) {
    const page = usePage();
    const user = (page.props.auth as SharedProps['auth'] | undefined)?.user ?? null;
    const isDesktop = useMediaQuery(useTheme().breakpoints.up('lg'));
    const [mobileOpen, setMobileOpen] = useState(false);
    const isItemsActive = page.url.startsWith('/items');

    const navigateToItems = () => {
        setMobileOpen(false);
        router.visit('/items');
    };

    const mobileNavigation = (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', p: 2, pt: 7 }}>
            <List component="nav" aria-label="Main navigation" sx={{ p: 0 }}>
                <ListItemButton selected={isItemsActive} onClick={navigateToItems}>
                    <ListItemIcon sx={{ minWidth: 36, color: isItemsActive ? 'primary.main' : 'text.secondary' }}>
                        <Inventory2Outlined />
                    </ListItemIcon>
                    <ListItemText primary="Items" />
                </ListItemButton>
            </List>
            <Box sx={{ mt: 'auto', borderTop: 1, borderColor: 'divider', pt: 2 }}>
                {user && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 1, pb: 1.5 }}>
                        <Avatar sx={{ width: 36, height: 36, bgcolor: 'muted.main', color: 'text.primary' }}>
                            {user.name.slice(0, 1).toUpperCase()}
                        </Avatar>
                        <Box sx={{ minWidth: 0 }}>
                            <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                                {user.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" noWrap>
                                {user.email}
                            </Typography>
                        </Box>
                    </Box>
                )}
                <ListItemButton onClick={() => router.post('/logout')}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                        <LogoutOutlined />
                    </ListItemIcon>
                    <ListItemText primary="Log out" />
                </ListItemButton>
            </Box>
        </Box>
    );

    return (
        <>
            <Head title={title} />
            <FlashToasts />
            {!isDesktop && (
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={() => setMobileOpen(false)}
                    sx={{ '& .MuiDrawer-paper': { width: 280, boxSizing: 'border-box' } }}
                >
                    <IconButton
                        aria-label="Close menu"
                        onClick={() => setMobileOpen(false)}
                        sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}
                    >
                        <CloseOutlined />
                    </IconButton>
                    {mobileNavigation}
                </Drawer>
            )}

            <AppBar position="sticky">
                <Toolbar
                    sx={{
                        width: '100%',
                        maxWidth: 1280,
                        minHeight: '64px !important',
                        mx: 'auto',
                        px: { xs: 2, sm: 3, lg: 4 },
                        gap: { xs: 1, sm: 2 },
                    }}
                >
                    {!isDesktop && (
                        <IconButton aria-label="Open menu" onClick={() => setMobileOpen(true)}>
                            <MenuOutlined />
                        </IconButton>
                    )}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 'auto', minWidth: 0 }}>
                        <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', borderRadius: 2 }}>
                            <LayersOutlined sx={{ fontSize: 19 }} />
                        </Avatar>
                        <Typography
                            variant="body1"
                            sx={{ color: 'text.primary', fontWeight: 700, letterSpacing: '-0.02em' }}
                            noWrap
                        >
                            ItemFlow
                        </Typography>
                    </Box>
                    {user && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
                            <Typography
                                variant="body2"
                                sx={{
                                    display: { xs: 'none', sm: 'block' },
                                    color: 'text.primary',
                                    fontWeight: 600,
                                    maxWidth: 180,
                                }}
                                noWrap
                            >
                                {user.name}
                            </Typography>
                            <Avatar sx={{ width: 36, height: 36, bgcolor: 'muted.main', color: 'text.primary' }}>
                                {user.name.slice(0, 1).toUpperCase()}
                            </Avatar>
                            <IconButton aria-label="Log out" onClick={() => router.post('/logout')}>
                                <LogoutOutlined />
                            </IconButton>
                        </Box>
                    )}
                </Toolbar>
            </AppBar>

            <Box
                sx={{
                    width: '100%',
                    maxWidth: 1280,
                    mx: 'auto',
                    px: { xs: 2, sm: 3, lg: 4 },
                    py: { xs: 3, sm: 4, lg: 5 },
                    display: 'grid',
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: '200px minmax(0, 1fr)' },
                    alignItems: 'start',
                    gap: { xs: 0, lg: 4 },
                }}
            >
                {isDesktop && (
                    <Paper
                        component="aside"
                        variant="outlined"
                        sx={{
                            position: 'sticky',
                            top: 88,
                            height: 'fit-content',
                            p: 1,
                            borderRadius: 2,
                            bgcolor: 'rgba(255,255,255,0.82)',
                            backdropFilter: 'blur(12px)',
                        }}
                    >
                        <List component="nav" aria-label="Main navigation" sx={{ p: 0 }}>
                            <ListItemButton selected={isItemsActive} onClick={navigateToItems} sx={{ minHeight: 44 }}>
                                <ListItemIcon
                                    sx={{ minWidth: 36, color: isItemsActive ? 'primary.main' : 'text.secondary' }}
                                >
                                    <Inventory2Outlined sx={{ fontSize: 19 }} />
                                </ListItemIcon>
                                <ListItemText
                                    primary={
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            Items
                                        </Typography>
                                    }
                                />
                            </ListItemButton>
                        </List>
                    </Paper>
                )}
                <Box component="main" sx={{ minWidth: 0 }}>
                    {children}
                </Box>
            </Box>
        </>
    );
}
