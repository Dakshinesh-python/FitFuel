import { useState, useCallback } from 'react';
import api from '../services/api';

/**
 * Generic data-fetching hook backed by the Axios API service.
 *
 * Usage:
 *   const { data, loading, error, execute } = useApi('/users/me', 'GET');
 *   useEffect(() => { execute(); }, []);
 */
const useApi = (url, method = 'GET') => {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const execute = useCallback(
    async (body = null, params = {}) => {
      setLoading(true);
      setError(null);
      try {
        const config = { method, url, params };
        if (body) config.data = body;
        const res = await api(config);
        setData(res.data?.data ?? res.data);
        return res.data;
      } catch (err) {
        const msg = err.response?.data?.message || err.message || 'Request failed';
        setError(msg);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [url, method]
  );

  return { data, loading, error, execute };
};

export default useApi;
