import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Box,
  MenuItem,
  Typography,
  Grid,
} from '@mui/material';
import { isRequired, isPriceValid } from '../../utils/validators';
import ErrorMessage from '../ErrorMessage';

const categories = [
  'Electronics',
  'Books',
  'Clothing',
  'Home',
  'Sports',
  'Beauty',
  'Toys',
  'Other',
];

const conditions = ['New', 'Like New', 'Used', 'Refurbished'];

export default function ProductForm({ initialData = null, onSubmit, loading }) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [category, setCategory] = useState(initialData?.category || '');
  const [price, setPrice] = useState(initialData?.price?.toString() || '');
  const [condition, setCondition] = useState(initialData?.condition || '');
  const [images, setImages] = useState(initialData?.images || ['', '', '', '', '']);

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setCategory(initialData.category);
      setPrice(initialData.price?.toString() || '');
      setCondition(initialData.condition);
      setImages(initialData.images || ['', '', '', '', '']);
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!isRequired(title)) errs.title = 'Title is required';
    if (!isRequired(description)) errs.description = 'Description is required';
    if (!isRequired(category)) errs.category = 'Category is required';
    if (!isRequired(price)) errs.price = 'Price is required';
    else if (!isPriceValid(price)) errs.price = 'Price must be a valid number';
    if (!isRequired(condition)) errs.condition = 'Condition is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleImageChange = (index, value) => {
    const newImages = [...images];
    newImages[index] = value;
    setImages(newImages);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    const filteredImages = images.filter((img) => img.trim() !== '');

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
      price: parseFloat(price),
      condition,
      images: filteredImages,
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        {initialData ? 'Edit Product' : 'Add New Product'}
      </Typography>
      <TextField
        label="Title"
        fullWidth
        margin="normal"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={!!errors.title}
        helperText={errors.title}
        disabled={loading}
      />
      <TextField
        label="Description"
        fullWidth
        margin="normal"
        multiline
        minRows={4}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={!!errors.description}
        helperText={errors.description}
        disabled={loading}
      />
      <TextField
        select
        label="Category"
        fullWidth
        margin="normal"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        error={!!errors.category}
        helperText={errors.category}
        disabled={loading}
      >
        {categories.map((cat) => (
          <MenuItem key={cat} value={cat}>
            {cat}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Price"
        fullWidth
        margin="normal"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        error={!!errors.price}
        helperText={errors.price}
        disabled={loading}
      />
      <TextField
        select
        label="Condition"
        fullWidth
        margin="normal"
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
        error={!!errors.condition}
        helperText={errors.condition}
        disabled={loading}
      >
        {conditions.map((cond) => (
          <MenuItem key={cond} value={cond}>
            {cond}
          </MenuItem>
        ))}
      </TextField>
      <Typography variant="subtitle1" mt={2}>
        Image URLs (up to 5)
      </Typography>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {images.map((img, idx) => (
          <Grid item xs={12} sm={6} key={idx}>
            <TextField
              label={`Image URL #${idx + 1}`}
              fullWidth
              value={img}
              onChange={(e) => handleImageChange(idx, e.target.value)}
              disabled={loading}
            />
          </Grid>
        ))}
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? 'Saving...' : 'Submit'}
        </Button>
      </Box>
      <ErrorMessage message={submitError} />
    </Box>
  );
}
