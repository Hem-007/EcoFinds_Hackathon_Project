import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchOrders } from '../redux/slices/ordersSlice';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import OrderItem from '../components/Orders/OrderItem';

export default function OrderHistoryPage() {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Your Orders
      </Typography>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      {orders.length === 0 && !loading && (
        <Typography>You have no orders yet.</Typography>
      )}
      {orders.map((order) => (
        <OrderItem key={order.id} order={order} />
      ))}
    </Container>
  );
}
