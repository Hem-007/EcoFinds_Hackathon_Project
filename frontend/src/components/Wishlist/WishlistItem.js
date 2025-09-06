import React from 'react';
import {
  Box,
  Typography,
  IconButton,
  Grid,
  Paper,
  Button,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export default function WishlistItem({ product, onMoveToCart, onRemove }) {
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
        <Grid item xs={9} sm={6}>
          <Typography variant="subtitle1">{product.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            ${product.price.toFixed(2)}
          </Typography>
        </Grid>
        <Grid item xs={12} sm={4} sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="contained"
            onClick={() => onMoveToCart(product)}
            size="small"
          >
            Move to Cart
          </Button>
          <IconButton
            color="error"
            onClick={() => onRemove(product.id)}
            aria-label="Remove from wishlist"
            size="small"
          >
            <DeleteIcon />
          </IconButton>
        </Grid>
      </Grid>
    </Paper>
  );
}
