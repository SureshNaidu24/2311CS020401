const VIEWED_KEY = 'viewedNotificationIds';

export function getViewedNotificationIds() {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(VIEWED_KEY);
    return storedValue ? JSON.parse(storedValue) : [];
  } catch (error) {
    return [];
  }
}

export function markNotificationAsViewed(id) {
  if (typeof window === 'undefined') {
    return;
  }

  const existingIds = getViewedNotificationIds();
  if (!existingIds.includes(id)) {
    const updatedIds = [...existingIds, id];
    window.localStorage.setItem(VIEWED_KEY, JSON.stringify(updatedIds));
  }
}
