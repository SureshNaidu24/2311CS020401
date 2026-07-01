import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Pagination,
  Stack,
  Typography,
} from '@mui/material';
import NotificationCard from '../components/NotificationCard';
import NotificationFilter from '../components/NotificationFilter';
import { useNotifications } from '../hooks/useNotifications';
import { getViewedNotificationIds, markNotificationAsViewed } from '../utils/viewed';

const PAGE_SIZE = 6;

export default function NotificationsPage() {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState('All');
  const [viewedIds, setViewedIds] = useState(() => getViewedNotificationIds());
  const { notifications, loading, error, totalPages } = useNotifications(page, PAGE_SIZE, filter);

  useEffect(() => {
    setViewedIds(getViewedNotificationIds());
  }, [notifications, page, filter]);

  const unreadCount = notifications.filter((notification) => !viewedIds.includes(notification.id)).length;

  const handleCardClick = (notificationId) => {
    markNotificationAsViewed(notificationId);
    setViewedIds((currentIds) =>
      currentIds.includes(notificationId) ? currentIds : [...currentIds, notificationId]
    );
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2}>
          <Box>
            <Typography variant="h4" fontWeight={700}>
              All Notifications
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Review all notifications and mark items as viewed.
            </Typography>
          </Box>
          <Typography variant="h6" color="primary">
            Unread: {unreadCount}
          </Typography>
        </Stack>

        <NotificationFilter value={filter} onChange={(nextFilter) => { setFilter(nextFilter); setPage(1); }} />

        {loading ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        ) : null}

        {error ? <Alert severity="error">{error}</Alert> : null}

        {!loading && !error && notifications.length === 0 ? (
          <Alert severity="info">No notifications matched your selection.</Alert>
        ) : null}

        {!loading && !error && notifications.length > 0 ? (
          <Box>
            {notifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                viewed={viewedIds.includes(notification.id)}
                onClick={() => handleCardClick(notification.id)}
              />
            ))}
          </Box>
        ) : null}

        {totalPages > 1 ? (
          <Box display="flex" justifyContent="center">
            <Pagination
              count={totalPages}
              page={page - 1}
              onChange={(_, nextPage) => setPage(nextPage + 1)}
              color="primary"
            />
          </Box>
        ) : null}
      </Stack>
    </Container>
  );
}
