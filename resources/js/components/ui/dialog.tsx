import MuiDialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import type { ReactNode } from 'react';

export interface DialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    children: ReactNode;
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
    return (
        <MuiDialog open={open} onClose={() => onOpenChange(false)} maxWidth={false} fullWidth>
            {children}
        </MuiDialog>
    );
}

export { DialogTitle };

export function DialogDescription({ children }: { children: ReactNode }) {
    return (
        <DialogContent sx={{ px: 3, pt: 0, pb: 1 }}>
            <DialogContentText sx={{ color: 'text.secondary', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {children}
            </DialogContentText>
        </DialogContent>
    );
}

export { DialogActions as DialogFooter };
