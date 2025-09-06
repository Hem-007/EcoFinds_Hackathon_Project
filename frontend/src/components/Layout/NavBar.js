import React, { useContext } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';
import { AuthContext } from '../../context/AuthContext';

export default function NavBar() {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}
        >
          ECOFINDS
        </Typography>
        {isAuthenticated ? (
          <>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Link
                component={RouterLink}
                to="/products"
                color="inherit"
                underline="none"
                variant="button"
              >
                Products
              </Link>
              <Link
                component={RouterLink}
                to="/cart"
                color="inherit"
                underline="none"
                variant="button"
              >
                Cart
              </Link>
              <Link
                component={RouterLink}
                to="/wishlist"
                color="inherit"
                underline="none"
                variant="button"
              >
                Wishlist
              </Link>
              <Link
                component={RouterLink}
                to="/addresses"
                color="inherit"
                underline="none"
                variant="button"
              >
                Addresses
              </Link>
              <Link
                component={RouterLink}
                to="/orders"
                color="inherit"
                underline="none"
                variant="button"
              >
                Orders
              </Link>
              {user?.roles?.includes('ROLE_ADMIN') && (
                <Link
                  component={RouterLink}
                  to="/admin"
                  color="inherit"
                  underline="none"
                  variant="button"
                >
                  Admin
                </Link>
              )}
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </Box>
          </>
        ) : (
          <Button
            color="inherit"
            component={RouterLink}
            to="/login"
            data-testid="login-button"
          >
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
