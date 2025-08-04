// app/_layout.js
import React from 'react';
import { Slot } from 'expo-router';
import { AuthProvider } from '../context/auth'; // ✅ Adjust path if needed

export default function RootLayout() {
  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}
