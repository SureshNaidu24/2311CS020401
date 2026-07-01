import React from 'react';
import {
  Badge,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import { getPriorityWeight } from '../utils/priority';

const typeColors = {
  Placement: 'success',
  Result: 'primary',
  Event: 'warning',
};

export default function NotificationCard({ notification, viewed, onClick }) {
  const isViewed = viewed;
  const isUnread = !isViewed;

  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        backgroundColor: isUnread ? '#e3f2fd' : '#fff',
        border: isUnread ? '1px solid #90caf9' : '1px solid #e0e0e0',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 3,
        },
        mb: 2,
      }}
      elevation={isUnread ? 2 : 1}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
          <Stack spacing={1} sx={{ flex: 1 }}>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
              <Chip label={notification.notification_type} color={typeColors[notification.notification_type] || 'default'} size="small" />
              <Chip
                label={isViewed ? 'Viewed' : 'New'}
                color={isViewed ? 'default' : 'secondary'}
                size="small"
              />
              <Chip label={`Priority ${getPriorityWeight(notification.notification_type)}`} variant="outlined" size="small" />
            </Stack>
            <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
              {notification.title || notification.message || 'Notification'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {notification.message}
            </Typography>
          </Stack>
          <Badge color="info" variant="dot" invisible={isViewed} />
        </Stack>
        <Divider sx={{ my: 1.5 }} />
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={1}>
          <Typography variant="body2" color="text.secondary">
            ID: {notification.id}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {new Date(notification.timestamp).toLocaleString()}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
