import React, { useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import LoginForm from '../components/Forms/LoginForm';
import { AuthContext } from '../context/AuthContext';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

export default function LoginPage() {
  const { login, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleLogin = async (email, password) => {
    const result = await login(email, password);
    if (result.success) {
      navigate('/');
    }
    return result;
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Typography variant="h4" component="h1" align="center" gutterBottom>
        Login to ECOFINDS
      </Typography>
      <LoginForm onLogin={handleLogin} />
    </Container>
  );
}
