import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';

export default function ProductCard({
  product,
  onAddToCart,
  onAddToWishlist,
  disableActions,
}) {
  const firstImage = product.images && product.images.length > 0 ? product.images[0] : '';

  return (
    <Card sx={{ maxWidth: 345, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Link
        component={RouterLink}
        to={`/products/${product.id}`}
        underline="none"
        sx={{ flexGrow: 1 }}
      >
        {firstImage ? (
          <CardMedia
            component="img"
            height="200"
            image={firstImage}
            alt={product.title}
            sx={{ objectFit: 'contain' }}
          />
        ) : (
          <CardMedia
            component="img"
            height="200"
            image="https://via.placeholder.com/200x200.png?text=No+Image"
            alt="No Image"
            sx={{ objectFit: 'contain' }}
          />
        )}
        <CardContent>
          <Typography gutterBottom variant="h6" component="div" noWrap>
            {product.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            ${product.price.toFixed(2)}
          </Typography>
        </CardContent>
      </Link>
      {!disableActions && (
        <CardActions>
          <Button size="small" onClick={() => onAddToCart(product)}>
            Add to Cart
          </Button>
          <Button size="small" onClick={() => onAddToWishlist(product)}>
            Add to Wishlist
          </Button>
        </CardActions>
      )}
    </Card>
  );
}
