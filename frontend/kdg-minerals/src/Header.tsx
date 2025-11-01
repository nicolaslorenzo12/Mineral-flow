import { useContext } from 'react';
import { Button, Box, Typography } from '@mui/material';
import SecurityContext from '../src/context/SecurityContext.ts';

export function Header() {
    const { logout, loggedInUser } = useContext(SecurityContext);

    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            padding={2}
            sx={{ width: '100%' }}
        >
            <Typography variant="body1" sx={{ marginRight: 2 }}>
                Hello {loggedInUser}
            </Typography>
            <Button variant="contained" color="primary" onClick={logout}>
                Logout
            </Button>
        </Box>
    );
}