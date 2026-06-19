'use client';
import React, { useState } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { NextAppDirEmotionCacheProvider } from './EmotionCache'; // Lo crearemos en el siguiente paso

// Definición de colores basada en el CSS del sitio Futura100
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0a74da', // El azul principal de los botones y links del sitio
      contrastText: '#ffffff',
    },
    background: {
      default: '#f6f9fc', // El gris ultra claro del fondo del panel
      paper: '#ffffff',
    },
    text: {
      primary: '#1e293b', // Gris oscuro para textos principales (Slate 800)
      secondary: '#64748b',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: 'none', // Quita las mayúsculas forzadas en los botones de MUI
      fontWeight: 600,
    },
  },
});

export default function ThemeRegistry({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}