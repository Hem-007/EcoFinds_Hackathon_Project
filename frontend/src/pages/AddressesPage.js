import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchAddresses,
  addAddress,
  editAddress,
  deleteAddress,
} from '../redux/slices/addressesSlice';

import {
  Container,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
} from '@mui/material';
import AddressItem from '../components/Addresses/AddressItem';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { isRequired } from '../utils/validators';

function AddressForm({ initialData, onCancel, onSave, loading }) {
  const [formData, setFormData] = useState({
    name: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({ ...initialData });
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!isRequired(formData.name)) errs.name = 'Name is required';
    if (!isRequired(formData.street)) errs.street = 'Street is required';
    if (!isRequired(formData.city)) errs.city = 'City is required';
    if (!isRequired(formData.state)) errs.state = 'State is required';
    if (!isRequired(formData.zipCode)) errs.zipCode = 'Zip code is required';
    if (!isRequired(formData.country)) errs.country = 'Country is required';
    if (!isRequired(formData.phone)) errs.phone = 'Phone is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave(formData);
    }
  };

  return (
    <>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 350 }}>
          <TextField
            label="Name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
            disabled={loading}
            fullWidth
          />
          <TextField
            label="Street"
            value={formData.street}
            onChange={(e) => handleChange('street', e.target.value)}
            error={!!errors.street}
            helperText={errors.street}
            disabled={loading}
            fullWidth
          />
          <TextField
            label="City"
            value={formData.city}
            onChange={(e) => handleChange('city', e.target.value)}
            error={!!errors.city}
            helperText={errors.city}
            disabled={loading}
            fullWidth
          />
          <TextField
            label="State"
            value={formData.state}
            onChange={(e) => handleChange('state', e.target.value)}
            error={!!errors.state}
            helperText={errors.state}
            disabled={loading}
            fullWidth
          />
          <TextField
            label="Zip Code"
            value={formData.zipCode}
            onChange={(e) => handleChange('zipCode', e.target.value)}
            error={!!errors.zipCode}
            helperText={errors.zipCode}
            disabled={loading}
            fullWidth
          />
          <TextField
            label="Country"
            value={formData.country}
            onChange={(e) => handleChange('country', e.target.value)}
            error={!!errors.country}
            helperText={errors.country}
            disabled={loading}
            fullWidth
          />
          <TextField
            label="Phone"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            error={!!errors.phone}
            helperText={errors.phone}
            disabled={loading}
            fullWidth
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading}>
          Save
        </Button>
      </DialogActions>
    </>
  );
}

export default function AddressesPage() {
  const dispatch = useDispatch();
  const { addresses, loading, error } = useSelector((state) => state.addresses);
  const [open, setOpen] = useState(false);
  const [editAddressData, setEditAddressData] = useState(null);

  useEffect(() => {
    dispatch(fetchAddresses());
  }, [dispatch]);

  const handleAddClick = () => {
    setEditAddressData(null);
    setOpen(true);
  };

  const handleEditClick = (address) => {
    setEditAddressData(address);
    setOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      dispatch(deleteAddress(id));
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSave = (formData) => {
    if (editAddressData) {
      dispatch(editAddress({ id: editAddressData.id, addressData: formData }));
    } else {
      dispatch(addAddress(formData));
    }
    setOpen(false);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Your Addresses
      </Typography>
      <Button variant="contained" sx={{ mb: 2 }} onClick={handleAddClick}>
        Add Address
      </Button>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      {addresses.length === 0 && !loading && (
        <Typography>You have no saved addresses.</Typography>
      )}
      {addresses.map((address) => (
        <AddressItem
          key={address.id}
          address={address}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      ))}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editAddressData ? 'Edit Address' : 'Add Address'}</DialogTitle>
        <AddressForm
          initialData={editAddressData}
          onCancel={handleClose}
          onSave={handleSave}
          loading={loading}
        />
      </Dialog>
    </Container>
  );
}
