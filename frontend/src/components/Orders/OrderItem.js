import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Button,
  Stack,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function OrderItem({ order }) {
  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1}
      >
        <Box>
          <Typography variant="subtitle1">Order #{order.id}</Typography>
          <Typography variant="body2">
            Date: {new Date(order.orderDate).toLocaleDateString()}
          </Typography>
          <Typography variant="body2">Status: {order.status}</Typography>
          <Typography variant="body2">
            Total Amount: ${order.totalAmount.toFixed(2)}
          </Typography>
        </Box>
        <Button
          variant="outlined"
          component={RouterLink}
          to={`/orders/${order.id}`}
          size="small"
        >
          View Details
        </Button>
      </Stack>
    </Paper>
  );
}
