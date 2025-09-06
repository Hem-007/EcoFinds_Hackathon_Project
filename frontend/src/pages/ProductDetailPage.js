import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProductById,
  clearProductDetail,
} from '../redux/slices/productsSlice';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { addToCart } from '../redux/slices/cartSlice';
import { addToWishlist } from '../redux/slices/wishlistSlice';

import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Paper,
  Chip,
  Divider,
} from '@mui/material';

export default function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { productDetail: product, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => {
      dispatch(clearProductDetail());
    };
  }, [dispatch, id]);

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity: 1 }));
  };

  const handleAddToWishlist = () => {
    dispatch(addToWishlist(product));
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!product) return null;

  return (
    <Container sx={{ mt: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={
              product.images && product.images.length > 0
                ? product.images[0]
                : 'https://via.placeholder.com/400x400.png?text=No+Image'
            }
            alt={product.title}
            sx={{ width: '100%', objectFit: 'contain', borderRadius: 1 }}
          />
          <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {product.images &&
              product.images.slice(1).map((img, idx) => (
                <Box
                  key={idx}
                  component="img"
                  src={img}
                  alt={`${product.title} - ${idx + 2}`}
                  sx={{
                    width: 80,
                    height: 80,
                    objectFit: 'cover',
                    borderRadius: 1,
                    cursor: 'pointer',
                    border: '1px solid #ccc',
                  }}
                />
              ))}
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom>
            {product.title}
          </Typography>
          <Typography variant="h6" color="primary" gutterBottom>
            ${product.price.toFixed(2)}
          </Typography>
          <Chip label={product.category} sx={{ mb: 2 }} />
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle1">
            Condition: {product.condition || 'N/A'}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            Seller: {product.seller ? product.seller.name : 'Unknown'}
          </Typography>
          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button variant="contained" onClick={handleAddToCart}>
              Add to Cart
            </Button>
            <Button variant="outlined" onClick={handleAddToWishlist}>
              Add to Wishlist
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
