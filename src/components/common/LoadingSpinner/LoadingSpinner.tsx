import React from 'react';
import styles from './LoadingSpinner.module.css';

interface LoadingSpinnerProps {
  fullPage?: boolean;
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  fullPage = false, 
  message = 'Memuat...' 
}) => {
  const containerClass = fullPage ? styles.fullPage : styles.inline;

  return (
    <div className={containerClass}>
      <div className={styles.spinnerWrapper}>
        <div className={styles.spinner}>
          <div className={styles.doubleBounce1}></div>
          <div className={styles.doubleBounce2}></div>
        </div>
        {message && <p className={styles.message}>{message}</p>}
      </div>
    </div>
  );
};

export default LoadingSpinner;
