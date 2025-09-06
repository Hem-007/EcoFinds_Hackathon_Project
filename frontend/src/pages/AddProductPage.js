import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductForm from '../components/Forms/ProductForm';
import { addProduct } from '../redux/slices/productsSlice';
import { useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function AddProductPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.products);
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = async (productData) => {
    setSubmitError(null);
    try {
      const resultAction = await dispatch(addProduct(productData));
      if (addProduct.fulfilled.match(resultAction)) {
        navigate('/products');
      } else {
        setSubmitError(resultAction.payload || 'Failed to add product');
      }
    } catch (err) {
      setSubmitError('Failed to add product');
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Add New Product
      </Typography>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      <ProductForm onSubmit={handleSubmit} loading={loading} />
      {submitError && <ErrorMessage message={submitError} />}
    </Container>
  );
}
