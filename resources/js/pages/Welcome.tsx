import { Head } from '@inertiajs/react';
import OpenInNewOutlined from '@mui/icons-material/OpenInNewOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { RustArtwork } from '../welcome/artwork';

interface Props {
    laravelVersion: string;
}

export default function Welcome({ laravelVersion }: Props) {
    return (
        <>
            <Head title="Laravel" />
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    px: { xs: 3, lg: 4 },
                    py: { xs: 3, lg: 4 },
                    backgroundColor: 'background.default',
                }}
            >
                <Paper
                    elevation={6}
                    sx={{
                        width: '100%',
                        maxWidth: 1024,
                        display: 'flex',
                        flexDirection: { xs: 'column-reverse', lg: 'row' },
                        overflow: 'hidden',
                        borderRadius: 2,
                    }}
                >
                    <Box sx={{ flex: 1, p: { xs: 3, lg: '56px 80px 40px' } }}>
                        <Typography variant="h2" sx={{ mb: 1 }}>
                            Let&apos;s get started
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            With so many options available to you,
                            <br /> we suggest you start with the following:
                        </Typography>
                        <Stack spacing={1} sx={{ mb: 3 }}>
                            <Typography variant="body2">
                                Read the{' '}
                                <Link href="https://laravel.com/rust/docs" target="_blank" rel="noreferrer">
                                    Documentation
                                </Link>
                            </Typography>
                            <Typography variant="body2">
                                Explore{' '}
                                <Link href="https://laravel.com/rust" target="_blank" rel="noreferrer">
                                    Laravel Rust
                                </Link>
                            </Typography>
                        </Stack>
                        <Button
                            variant="contained"
                            href="https://cloud.laravel.com"
                            target="_blank"
                            endIcon={<OpenInNewOutlined />}
                        >
                            Deploy now
                        </Button>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
                            Laravel Rust v{laravelVersion}
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            position: 'relative',
                            width: { xs: '100%', lg: 438 },
                            aspectRatio: { xs: '335 / 364', lg: '438 / 364' },
                            flexShrink: 0,
                            overflow: 'hidden',
                        }}
                    >
                        <RustArtwork />
                    </Box>
                </Paper>
            </Box>
        </>
    );
}
