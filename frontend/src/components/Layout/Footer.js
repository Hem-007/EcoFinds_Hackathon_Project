import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#1976d2',
        color: 'white',
        py: 3,
        px: 2,
        mt: 'auto',
        textAlign: 'center',
      }}
    >
      <Typography variant="body2">
        © {new Date().getFullYear()} ECOFINDS. All rights reserved.
      </Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        <Link
          href="https://github.com/yourusername/ecofinds-frontend"
          target="_blank"
          rel="noopener"
          color="inherit"
          underline="hover"
        >
          Project Repository
        </Link>{' '}
        |{' '}
        <Link
          href="/privacy"
          color="inherit"
          underline="hover"
        >
          Privacy Policy
        </Link>{' '}
        |{' '}
        <Link
          href="/terms"
          color="inherit"
          underline="hover"
        >
          Terms of Service
        </Link>
      </Typography>
    </Box>
  );
}
