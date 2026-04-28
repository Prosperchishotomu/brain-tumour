import React from 'react';
import Head from 'next/head';
import { Inter, Poppins } from 'next/font/google';
import '@/styles/globals.css';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';

const inter = Inter({ subsets: ['latin'], variable: '--font-primary', weight: ['300', '400', '500', '600', '700', '800', '900'] });
const poppins = Poppins({ subsets: ['latin'], variable: '--font-heading', weight: ['400', '500', '600', '700', '800'] });

export default function App({ Component, pageProps, router }) {
  return (
    <div className={`${inter.variable} ${poppins.variable}`}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="description" content="NeuroSight AI - Advanced Medical MRI Reasoning & Brain Tumor Diagnostics System." />
        <title>NeuroSight AI | Brain Tumor Detection System</title>
      </Head>
      <AnimatePresence mode="wait">
        <motion.div
          key={router.route}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, mass: 0.8 }}
        >
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
      <Toaster
        position="top-right"
        gutter={10}
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 500,
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            maxWidth: '380px',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: 'white' },
            style: { background: '#ecfdf5', color: '#065f46', border: '1px solid #6ee7b7' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: 'white' },
            style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5' },
          },
        }}
      />
    </div>
  );
}
