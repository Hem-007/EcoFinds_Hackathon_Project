import React from 'react';
import {
  Box,
  Typography,
  IconButton,
  TextField,
  Grid,
  Paper,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export default function CartItem({ item, onQuantityChange, onRemove }) {
  const { product, quantity } = item;

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value > 0) {
      onQuantityChange(product.id, value);
    }
  };

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={3} sm={2}>
          <Box
            component="img"
            src={
              product.images && product.images.length > 0
                ? product.images[0]
                : 'https://via.placeholder.com/80x80.png?text=No+Image'
            }
            alt={product.title}
            sx={{ width: '100%', height: 'auto', objectFit: 'contain' }}
          />
        </Grid>
        <Grid item xs={9} sm={4}>
          <Typography variant="subtitle1">{product.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            ${product.price.toFixed(2)}
          </Typography>
        </Grid>
        <Grid item xs={6} sm={3}>
          <TextField
            label="Quantity"
            type="number"
            value={quantity}
            onChange={handleQuantityChange}
            inputProps={{ min: 1, style: { textAlign: 'center' } }}
            size="small"
            sx={{ maxWidth: 80 }}
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <IconButton
            color="error"
            onClick={() => onRemove(product.id)}
            aria-label="Remove item"
          >
            <DeleteIcon />
          </IconButton>
        </Grid>
      </Grid>
    </Paper>
  );
}
