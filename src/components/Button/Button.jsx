import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Button.module.css';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', onClick, className = '', to, type = 'button', style }) => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (to) {
      if (to.startsWith('#')) {
        window.location.href = to;
      } else {
        navigate(to);
        window.scrollTo(0, 0);
      }
    }
    if (onClick) onClick(e);
  };

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${styles.button} ${styles[variant]} ${className}`}
      onClick={handleClick}
      style={style}
    >
      {children}
    </motion.button>
  );
};

export default Button;
