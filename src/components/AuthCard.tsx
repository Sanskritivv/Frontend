import React, { useState } from 'react';
import { Card, CardContent, Box } from '@mui/material';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';

export const AuthCard: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleSwitchMode = (newMode: 'login' | 'signup') => {
    setIsTransitioning(true);
    setTimeout(() => {
      setMode(newMode);
      setIsTransitioning(false);
    }, 250); // Matches the CSS transition length
  };

  return (
    <Card
      sx={{
        width: '100%',
        maxWidth: 480,
        margin: '20px',
        background: 'rgba(15, 23, 42, 0.55)', // Custom dark glass panel
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        borderRadius: '24px',
        overflow: 'hidden',
        zIndex: 10,
        position: 'relative',
      }}
    >
      {/* Decorative top accent gradient line */}
      <Box
        sx={{
          height: '4px',
          width: '100%',
          background: 'linear-gradient(90deg, #6366f1 0%, #a855f7 50%, #f472b6 100%)',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      />

      <CardContent sx={{ p: { xs: 4, sm: 5 } }}>
        <Box
          sx={{
            opacity: isTransitioning ? 0 : 1,
            transform: isTransitioning ? 'translateY(10px)' : 'translateY(0)',
            transition: 'opacity 0.25s ease-out, transform 0.25s ease-out',
          }}
        >
          {mode === 'login' ? (
            <LoginForm onSwitchToSignup={() => handleSwitchMode('signup')} />
          ) : (
            <SignupForm onSwitchToLogin={() => handleSwitchMode('login')} />
          )}
        </Box>
      </CardContent>
    </Card>
  );
};
export default AuthCard;
