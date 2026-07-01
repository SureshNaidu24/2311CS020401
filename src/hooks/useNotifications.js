import { useEffect, useState } from 'react';
import { fetchNotifications } from '../api/notifications';

export function useNotifications(page, limit, filter) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    let isMounted = true;

    const loadNotifications = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await fetchNotifications({
          page,
          limit,
          notification_type: filter === 'All' ? undefined : filter,
        });

        if (!isMounted) {
          return;
        }

        const items = Array.isArray(data?.items) ? data.items : [];
        setNotifications(items);
        setTotalPages(data?.total_pages || 1);
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load notifications.');
          setNotifications([]);
          setTotalPages(1);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadNotifications();

    return () => {
      isMounted = false;
    };
  }, [page, limit, filter]);

  return { notifications, loading, error, totalPages };
}
