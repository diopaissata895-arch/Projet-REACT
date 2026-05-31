import * as React from 'react';
import Container from '@mui/material/Container';

// ✅ CHEMIN PARFAIT : shared-theme (minuscules + tiret)
import AppTheme from '../shared-theme/AppTheme';

import AppAppBar from './AppAppBar';
import MainContent from './MainContent';
import Latest from './Latest';
import Footer from './Footer';

export default function Blog(props) {
  return (
    <AppTheme {...props}>
      <AppAppBar />
      <Container maxWidth="lg" component="main">
        <MainContent />
        <Latest />
      </Container>
      <Footer />
    </AppTheme>
  );
}