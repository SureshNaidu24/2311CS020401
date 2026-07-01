import React, { useState } from 'react';
import { Box, Button, ButtonGroup, Container, Stack, Typography } from '@mui/material';
import NotificationsPage from './pages/NotificationsPage';
import PriorityNotificationsPage from './pages/PriorityNotificationsPage';

export default function App() {
  const [activeView, setActiveView] = useState('all');

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fb', py: 3 }}>
      <Container maxWidth="lg">
        <Stack spacing={3}>
          <Box textAlign="center">
            <Typography variant="h3" fontWeight={700} gutterBottom>
              Notification Management Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Review, filter, and prioritize incoming notifications with a modern responsive UI.
            </Typography>
          </Box>

          <Box display="flex" justifyContent="center">
            <ButtonGroup variant="contained" color="primary" aria-label="view switcher">
              <Button onClick={() => setActiveView('all')} variant={activeView === 'all' ? 'contained' : 'outlined'}>
                All Notifications
              </Button>
              <Button onClick={() => setActiveView('priority')} variant={activeView === 'priority' ? 'contained' : 'outlined'}>
                Priority Notifications
              </Button>
            </ButtonGroup>
          </Box>

          {activeView === 'all' ? <NotificationsPage /> : <PriorityNotificationsPage />}
        </Stack>
      </Container>
    </Box>
  );
}
