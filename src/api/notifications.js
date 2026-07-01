const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzExY3MwMjA0MDFAbWFsbGFyZWRkeXVuaXZlcnNpdHkuYWMuaW4iLCJleHAiOjE3ODI4ODkwOTksImlhdCI6MTc4Mjg4ODE5OSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjY4NDFlNTc1LWNhMTctNGE0MC05NWRlLTY5MGEzMWQ3YzkyYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1hbmRhbWFuZWRpIHN1cmVzaCIsInN1YiI6IjgxZDkxMzljLTUyYjUtNGJjOS04ZDc1LWVhMjM2OTM1ZjA3MyJ9LCJlbWFpbCI6IjIzMTFjczAyMDQwMUBtYWxsYXJlZGR5dW5pdmVyc2l0eS5hYy5pbiIsIm5hbWUiOiJtYW5kYW1hbmVkaSBzdXJlc2giLCJyb2xsTm8iOiIyMzExY3MwMjA0MDEiLCJhY2Nlc3NDb2RlIjoieHBRZGRkIiwiY2xpZW50SUQiOiI4MWQ5MTM5Yy01MmI1LTRiYzktOGQ3NS1lYTIzNjkzNWYwNzMiLCJjbGllbnRTZWNyZXQiOiJmWEJWZW5yckhKcVREZXFVIn0.EYS80LRfVr7ciiVIsXR0tsEO0-ByUYCdBeQNSbF5DuE';
const BASE_URL = 'http://4.224.186.213/evaluation-service/notifications';

export async function fetchNotifications({ page = 1, limit = 10, notification_type } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (notification_type && notification_type !== 'All') {
    params.append('notification_type', notification_type);
  }

  try {
    const response = await fetch(`${BASE_URL}?${params.toString()}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      const responseText = await response.text();
      throw new Error(`Request failed with status ${response.status}${responseText ? `: ${responseText}` : ''}`);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch notifications: ${error.message}`);
    }

    throw new Error('Failed to fetch notifications.');
  }
}

