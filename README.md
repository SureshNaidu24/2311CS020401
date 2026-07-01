# Notification Management App

A responsive notification dashboard built with React, Vite, and Material UI. The app provides two views:

- All Notifications
- Priority Notifications

## Features

- Fetch notifications from the provided API endpoint
- Filter notifications by type
- Paginate the main notifications view
- Mark notifications as viewed and persist the state with localStorage
- Show unread counts and highlight unread cards
- Sort priority notifications by priority weight and timestamp
- Select the number of top priority notifications to display

## Folder Structure

- src/api/notifications.js
- src/components/NotificationCard.jsx
- src/components/NotificationFilter.jsx
- src/hooks/useNotifications.js
- src/pages/NotificationsPage.jsx
- src/pages/PriorityNotificationsPage.jsx
- src/utils/priority.js
- src/utils/viewed.js
- src/App.jsx
- src/main.jsx

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local Vite URL shown in the terminal.

## API Token

The evaluator must replace the placeholder bearer token in src/api/notifications.js with a valid token before running the app:

```js
const ACCESS_TOKEN = 'ADD_YOUR_TEMP_TOKEN_HERE';
```
