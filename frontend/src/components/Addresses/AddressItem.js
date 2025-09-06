import React from 'react';
import {
  Paper,
  Typography,
  IconButton,
  Box,
  Stack,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function AddressItem({ address, onEdit, onDelete }) {
  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="subtitle1">{address.name}</Typography>
          <Box>
            <IconButton
              aria-label="edit address"
              onClick={() => onEdit(address)}
              size="small"
            >
              <EditIcon />
            </IconButton>
            <IconButton
              aria-label="delete address"
              onClick={() => onDelete(address.id)}
              color="error"
              size="small"
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        </Stack>
        <Typography>{address.street}</Typography>
        <Typography>
          {address.city}, {address.state} {address.zipCode}
        </Typography>
        <Typography>{address.country}</Typography>
        <Typography>Phone: {address.phone}</Typography>
      </Box>
    </Paper>
  );
}
