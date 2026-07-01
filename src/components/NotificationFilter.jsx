import React from 'react';
import { MenuItem, Select, Stack, Typography } from '@mui/material';

const FILTER_OPTIONS = ['All', 'Placement', 'Result', 'Event'];

export default function NotificationFilter({ value, onChange }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ xs: 'stretch', sm: 'center' }}>
      <Typography variant="subtitle1" fontWeight={600}>
        Filter by type
      </Typography>
      <Select value={value} onChange={(event) => onChange(event.target.value)} size="small" sx={{ minWidth: 180 }}>
        {FILTER_OPTIONS.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </Select>
    </Stack>
  );
}
