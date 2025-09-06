import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  Select,
  MenuItem,
  IconButton,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import CloseIcon from '@mui/icons-material/Close';

export default function AdminOrderManagementPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.get('/admin/orders', {
        params: { page: page + 1 },
      });
      setOrders(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [page]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await axiosInstance.put(`/admin/orders/${orderId}/status`, { status });
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update order status');
    }
  };

  const openOrderDetails = (order) => {
    setSelectedOrder(order);
  };

  const closeOrderDetails = () => {
    setSelectedOrder(null);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Admin Order Management
      </Typography>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Order ID</TableCell>
            <TableCell>User</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Total Amount</TableCell>
            <TableCell>Details</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.length === 0 && !loading && (
            <TableRow>
              <TableCell colSpan={6} align="center">
                No orders found.
              </TableCell>
            </TableRow>
          )}
          {orders.slice(0, rowsPerPage).map((order) => (
            <TableRow key={order.id}>
              <TableCell>{order.id}</TableCell>
              <TableCell>{order.user?.name || 'Unknown'}</TableCell>
              <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
              <TableCell>
                <Select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  size="small"
                >
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Processing">Processing</MenuItem>
                  <MenuItem value="Shipped">Shipped</MenuItem>
                  <MenuItem value="Delivered">Delivered</MenuItem>
                  <MenuItem value="Cancelled">Cancelled</MenuItem>
                </Select>
              </TableCell>
              <TableCell>${order.totalAmount.toFixed(2)}</TableCell>
              <TableCell>
                <Button size="small" onClick={() => openOrderDetails(order)}>
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TablePagination
        component="div"
        count={1000} 
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
      <Dialog open={!!selectedOrder} onClose={closeOrderDetails} maxWidth="sm" fullWidth>
        <DialogTitle>
          Order Details
          <IconButton
            aria-label="close"
            onClick={closeOrderDetails}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {selectedOrder && (
            <>
              <Typography variant="subtitle1" gutterBottom>
                Order #{selectedOrder.id} - {selectedOrder.status}
              </Typography>
              <Typography variant="body2" gutterBottom>
                Date: {new Date(selectedOrder.orderDate).toLocaleString()}
              </Typography>
              <Typography variant="body2" gutterBottom>
                User: {selectedOrder.user?.name || 'Unknown'}
              </Typography>
              <Typography variant="body2" gutterBottom>
                Total Amount: ${selectedOrder.totalAmount.toFixed(2)}
              </Typography>
              <Typography variant="h6" gutterBottom>
                Items:
              </Typography>
              <List dense>
                {selectedOrder.items?.map((item) => (
                  <ListItem key={item.product?.id || item.id}>
                    <ListItemText
                      primary={`${item.product?.title || 'Unknown'} x${item.quantity}`}
                      secondary={`Price: $${item.product?.price.toFixed(2) || '0.00'}`}
                    />
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={closeOrderDetails}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
