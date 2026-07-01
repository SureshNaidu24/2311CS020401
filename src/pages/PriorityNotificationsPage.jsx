import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material';
import NotificationCard from '../components/NotificationCard';
import NotificationFilter from '../components/NotificationFilter';
import { useNotifications } from '../hooks/useNotifications';
import { getTopPriorityNotifications, sortByPriority } from '../utils/priority';
import { getViewedNotificationIds, markNotificationAsViewed } from '../utils/viewed';

const TOP_OPTIONS = [3, 5, 10];

export default function PriorityNotificationsPage() {
  const [filter, setFilter] = useState('All');
  const [topN, setTopN] = useState(5);
  const [viewedIds, setViewedIds] = useState(() => getViewedNotificationIds());
  const { notifications, loading, error } = useNotifications(1, 50, filter);

  useEffect(() => {
    setViewedIds(getViewedNotificationIds());
  }, [notifications, filter]);

  const prioritizedNotifications = useMemo(() => {
    const sorted = sortByPriority(notifications);
    const withViewState = sorted.map((notification) => ({
      ...notification,
      viewed: viewedIds.includes(notification.id),
    }));

    return withViewState.sort((a, b) => {
      if (a.viewed === b.viewed) {
        return 0;
      }
      return a.viewed ? 1 : -1;
    });
  }, [notifications, viewedIds]);

  const topNotifications = useMemo(() => getTopPriorityNotifications(prioritizedNotifications, topN), [prioritizedNotifications, topN]);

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
              Priority Notifications
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Highest-priority notifications first, with the newest items leading each priority group.
            </Typography>
          </Box>
          <FormControl size="small" sx={{ minWidth: 140 }}>
            <InputLabel>Top N</InputLabel>
            <Select value={topN} label="Top N" onChange={(event) => setTopN(event.target.value)}>
              {TOP_OPTIONS.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        <NotificationFilter value={filter} onChange={(nextFilter) => setFilter(nextFilter)} />

        {loading ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        ) : null}

        {error ? <Alert severity="error">{error}</Alert> : null}

        {!loading && !error && topNotifications.length === 0 ? (
          <Alert severity="info">No priority notifications available.</Alert>
        ) : null}

        {!loading && !error && topNotifications.length > 0 ? (
          <Box>
            {topNotifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                viewed={notification.viewed}
                onClick={() => handleCardClick(notification.id)}
              />
            ))}
          </Box>
        ) : null}
      </Stack>
    </Container>
  );
}
