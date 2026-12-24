// Vercel Web Analytics initialization
// This file imports and initializes @vercel/analytics for the static HTML site
import { inject } from '@vercel/analytics';

// Initialize Vercel Web Analytics
inject({
  mode: 'auto', // Automatically detect development or production
  debug: false
});
