import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO/SEO';
import Button from '../../components/Button/Button';
import PageTransition from '../../components/PageTransition/PageTransition';

const NotFound = () => {
  return (
    <PageTransition>
      <div style={{ padding: '150px 20px', textAlign: 'center', minHeight: '70vh' }}>
        <SEO title="Page Not Found | Authentra Ceylon" description="The page you are looking for does not exist." />
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>404 - Page Not Found</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: 'var(--color-text)' }}>Sorry, the page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" style={{ textDecoration: 'none' }}><Button variant="primary">Return to Homepage</Button></Link>
      </div>
    </PageTransition>
  );
};

export default NotFound;