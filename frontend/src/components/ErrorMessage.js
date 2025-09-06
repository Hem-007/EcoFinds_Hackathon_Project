import React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';

export default function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <Box sx={{ my: 2 }}>
      <Alert severity="error">{message}</Alert>
    </Box>
  );
}
