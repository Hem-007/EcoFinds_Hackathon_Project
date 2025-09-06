import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  removeFromWishlist,
  addToWishlist,
} from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import WishlistItem from '../components/Wishlist/WishlistItem';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  const handleMoveToCart = (product) => {
    dispatch(addToCart({ product, quantity: 1 }));
    dispatch(removeFromWishlist(product.id));
  };

  const handleRemove = (productId) => {
    dispatch(removeFromWishlist(productId));
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Your Wishlist
      </Typography>
      {wishlistItems.length === 0 ? (
        <Typography>Your wishlist is empty.</Typography>
      ) : (
        wishlistItems.map((product) => (
          <WishlistItem
            key={product.id}
            product={product}
            onMoveToCart={handleMoveToCart}
            onRemove={handleRemove}
          />
        ))
      )}
    </Container>
  );
}
