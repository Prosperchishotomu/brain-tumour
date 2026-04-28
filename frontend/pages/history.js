// Redirect to new records page for backwards compatibility
import { useEffect } from 'react';
import { useRouter } from 'next/router';
export default function HistoryRedirect() {
  const router = useRouter();
  useEffect(() => { router.replace('/records'); }, []);
  return null;
}
