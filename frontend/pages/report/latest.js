import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import AppLayout from '../../components/AppLayout';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function LatestReport() {
  const router = useRouter();

  useEffect(() => {
    async function fetchLatest() {
      try {
        // Fetch only the most recent prediction
        const data = await api.getPredictionHistory(1, 1);
        if (data && data.results && data.results.length > 0) {
          const latestId = data.results[0].id;
          // Redirect to the detail page of the latest scan
          router.replace(`/detail/${latestId}`);
        } else {
          toast.error('No diagnostic reports found in history.');
          router.replace('/records');
        }
      } catch (err) {
        console.error('Error fetching latest report:', err);
        toast.error('Failed to locate the latest report.');
        router.replace('/records');
      }
    }

    fetchLatest();
  }, [router]);

  return (
    <AppLayout>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: '20px' }}>
        <div className="spinner" style={{ width: '40px', height: '40px', borderWidth: '4px' }}></div>
        <h2 style={{ color: 'var(--color-gray-700)', fontSize: 'var(--text-lg)' }}>Loading Latest Report...</h2>
      </div>
      
      <style jsx>{`
        .spinner {
          border: 4px solid rgba(99, 102, 241, 0.2);
          border-left-color: var(--color-primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </AppLayout>
  );
}
