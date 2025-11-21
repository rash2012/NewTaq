// src/components/Common/LoadingSpinner.jsx
import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ 
  size = 'medium', 
  color = 'primary',
  type = 'spinner',
  text = '',
  overlay = false,
  fullScreen = false 
}) => {
  const sizeClasses = {
    small: 'spinner-small',
    medium: 'spinner-medium',
    large: 'spinner-large',
    xlarge: 'spinner-xlarge'
  };

  const colorClasses = {
    primary: 'spinner-primary',
    secondary: 'spinner-secondary',
    success: 'spinner-success',
    warning: 'spinner-warning',
    danger: 'spinner-danger',
    light: 'spinner-light',
    dark: 'spinner-dark'
  };

  const renderSpinner = () => {
    switch (type) {
      case 'dots':
        return (
          <div className={`dots-loader ${sizeClasses[size]} ${colorClasses[color]}`}>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        );
      
      case 'pulse':
        return (
          <div className={`pulse-loader ${sizeClasses[size]} ${colorClasses[color]}`}></div>
        );
      
      case 'bar':
        return (
          <div className={`bar-loader ${sizeClasses[size]} ${colorClasses[color]}`}>
            <div className="bar"></div>
          </div>
        );
      
      case 'spinner':
      default:
        return (
          <div className={`spinner ${sizeClasses[size]} ${colorClasses[color]}`}></div>
        );
    }
  };

  const content = (
    <div className={`loading-container ${fullScreen ? 'full-screen' : ''}`}>
      {renderSpinner()}
      {text && <p className="loading-text">{text}</p>}
    </div>
  );

  if (overlay) {
    return (
      <div className="loading-overlay">
        {content}
      </div>
    );
  }

  return content;
};

export default LoadingSpinner;