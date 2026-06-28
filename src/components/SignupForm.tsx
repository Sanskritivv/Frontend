import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Divider,
  Alert,
  Snackbar,
  CircularProgress,
  Collapse,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  EmailOutlined,
  LockOutlined,
  PersonOutlineOutlined,
  CheckCircleOutlined,
  RadioButtonUnchecked,
} from '@mui/icons-material';

// Authentic Google SVG Icon
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

interface SignupFormProps {
  onSwitchToLogin: () => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({ onSwitchToLogin }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password Visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Field Errors
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  // Focus status (to show live password strength indicators)
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  // UI status states
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Validation checkers
  const validateName = (value: string): boolean => {
    if (!value) {
      setNameError('Full name is required');
      return false;
    }
    if (value.trim().length < 2) {
      setNameError('Name must be at least 2 characters');
      return false;
    }
    setNameError('');
    return true;
  };

  const validateEmail = (value: string): boolean => {
    if (!value) {
      setEmailError('Email is required');
      return false;
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(value)) {
      setEmailError('Please enter a valid email address');
      return false;
    }
    setEmailError('');
    return true;
  };

  // Password strength checks
  const passLength = password.length >= 8;
  const passHasUpper = /[A-Z]/.test(password);
  const passHasLower = /[a-z]/.test(password);
  const passHasDigit = /[0-9]/.test(password);
  const passHasSpecial = /[^A-Za-z0-9]/.test(password);

  const validatePassword = (value: string): boolean => {
    if (!value) {
      setPasswordError('Password is required');
      return false;
    }
    if (!(value.length >= 8 && /[A-Z]/.test(value) && /[a-z]/.test(value) && /[0-9]/.test(value) && /[^A-Za-z0-9]/.test(value))) {
      setPasswordError('Password must satisfy all security requirements');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const validateConfirmPassword = (confirmValue: string, originalValue: string): boolean => {
    if (!confirmValue) {
      setConfirmPasswordError('Please confirm your password');
      return false;
    }
    if (confirmValue !== originalValue) {
      setConfirmPasswordError('Passwords do not match');
      return false;
    }
    setConfirmPasswordError('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isNameValid = validateName(fullName);
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmValid = validateConfirmPassword(confirmPassword, password);

    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
      setIsLoading(true);
      // Simulate API registration
      setTimeout(() => {
        setIsLoading(false);
        setShowSuccessToast(true);
        // Reset form fields
        setFullName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      }, 1500);
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ textAlign: 'center', mb: 1 }}>
        Create Account
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: 4 }}>
        Join us today to set up your profile and explore the system.
      </Typography>

      <form onSubmit={handleSubmit} noValidate>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {/* Full Name */}
          <TextField
            id="signup-name"
            label="Full Name"
            variant="outlined"
            type="text"
            fullWidth
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (nameError) validateName(e.target.value);
            }}
            onBlur={() => validateName(fullName)}
            error={!!nameError}
            helperText={nameError}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineOutlined sx={{ color: nameError ? 'error.main' : 'text.secondary' }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Email */}
          <TextField
            id="signup-email"
            label="Email Address"
            variant="outlined"
            type="email"
            fullWidth
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) validateEmail(e.target.value);
            }}
            onBlur={() => validateEmail(email)}
            error={!!emailError}
            helperText={emailError}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlined sx={{ color: emailError ? 'error.main' : 'text.secondary' }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Password */}
          <TextField
            id="signup-password"
            label="Password"
            variant="outlined"
            type={showPassword ? 'text' : 'password'}
            fullWidth
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (passwordError) validatePassword(e.target.value);
              if (confirmPassword) validateConfirmPassword(confirmPassword, e.target.value);
            }}
            onFocus={() => setIsPasswordFocused(true)}
            onBlur={() => {
              setIsPasswordFocused(false);
              validatePassword(password);
            }}
            error={!!passwordError}
            helperText={passwordError}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined sx={{ color: passwordError ? 'error.main' : 'text.secondary' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: 'text.secondary' }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Dynamic Password Strength checklist */}
          <Collapse in={isPasswordFocused || !!password}>
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                mb: 0.5,
              }}
            >
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1, fontWeight: 600 }}>
                Password Security Checklist:
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                <RequirementItem label="Min 8 characters" checked={passLength} />
                <RequirementItem label="Uppercase letter" checked={passHasUpper} />
                <RequirementItem label="Lowercase letter" checked={passHasLower} />
                <RequirementItem label="Number (0-9)" checked={passHasDigit} />
                <RequirementItem label="Special symbol" checked={passHasSpecial} />
              </Box>
            </Box>
          </Collapse>

          {/* Confirm Password */}
          <TextField
            id="signup-confirm-password"
            label="Confirm Password"
            variant="outlined"
            type={showConfirmPassword ? 'text' : 'password'}
            fullWidth
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (confirmPasswordError) validateConfirmPassword(e.target.value, password);
            }}
            onBlur={() => validateConfirmPassword(confirmPassword, password)}
            error={!!confirmPasswordError}
            helperText={confirmPasswordError}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined sx={{ color: confirmPasswordError ? 'error.main' : 'text.secondary' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle confirm password visibility"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                      sx={{ color: 'text.secondary' }}
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <Button
            id="signup-submit"
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            disabled={isLoading}
            sx={{
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 600,
              boxShadow: '0 4px 15px rgba(99, 102, 241, 0.25)',
              mt: 1,
            }}
          >
            {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Get Started'}
          </Button>
        </Box>
      </form>

      <Divider sx={{ my: 3.5, color: 'text.secondary', fontSize: '0.8rem', borderColor: 'rgba(255, 255, 255, 0.08)' }}>
        or continue with
      </Divider>

      <Button
        id="google-signup"
        variant="outlined"
        fullWidth
        startIcon={<GoogleIcon />}
        sx={{
          py: 1.25,
          color: 'text.primary',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          background: 'rgba(255, 255, 255, 0.02)',
          borderRadius: 12,
          transition: 'all 0.3s',
          '&:hover': {
            borderColor: 'rgba(255, 255, 255, 0.2)',
            background: 'rgba(255, 255, 255, 0.06)',
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
          },
        }}
      >
        Sign up with Google
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5, mt: 4 }}>
        <Typography variant="body2" color="text.secondary">
          Already have an account?
        </Typography>
        <Button
          id="switch-to-login"
          variant="text"
          onClick={onSwitchToLogin}
          sx={{
            p: 0,
            minWidth: 'auto',
            color: 'primary.main',
            fontWeight: 600,
            fontSize: '0.875rem',
            '&:hover': {
              background: 'transparent',
              color: 'primary.light',
              textDecoration: 'underline',
            },
          }}
        >
          Sign In
        </Button>
      </Box>

      {/* Verification Feedback SnackBar */}
      <Snackbar
        open={showSuccessToast}
        autoHideDuration={4000}
        onClose={() => setShowSuccessToast(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setShowSuccessToast(false)}
          severity="success"
          variant="filled"
          sx={{ width: '100%', borderRadius: '10px' }}
        >
          Account created successfully! Welcome to the portal.
        </Alert>
      </Snackbar>
    </Box>
  );
};

// Sub-component for individual checklist requirements
interface RequirementItemProps {
  label: string;
  checked: boolean;
}

const RequirementItem: React.FC<RequirementItemProps> = ({ label, checked }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
      {checked ? (
        <CheckCircleOutlined sx={{ fontSize: 16, color: '#34d399' }} />
      ) : (
        <RadioButtonUnchecked sx={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.2)' }} />
      )}
      <Typography
        variant="caption"
        sx={{
          color: checked ? '#34d399' : 'text.secondary',
          transition: 'color 0.2s ease',
        }}
      >
        {label}
      </Typography>
    </Box>
  );
};
