import React from 'react';

const buttonStyles = {
  padding: '10px 15px',
  fontSize: '14px',
  fontWeight: 'bold',
  borderRadius: '4px',
  cursor: 'pointer',
  border: 'none',
  outline: 'none',
  transition: 'background-color 0.3s ease',
};

const variants = {
  primary: {
    backgroundColor: '#007bff',
    color: 'white',
    '&:hover': {
      backgroundColor: '#0069d9',
    },
  },
  secondary: {
    backgroundColor: '#6c757d',
    color: 'white',
    '&:hover': {
      backgroundColor: '#5a6268',
    },
  },
  success: {
    backgroundColor: '#28a745',
    color: 'white',
    '&:hover': {
      backgroundColor: '#218838',
    },
  },
};

const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  style = {},
  ...props 
}) => {
  const variantStyle = variants[variant] || variants.primary;
  
  return (
    <button
      style={{ ...buttonStyles, ...variantStyle, ...style }}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
