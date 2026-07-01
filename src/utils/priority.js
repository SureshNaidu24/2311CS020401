const PRIORITY_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function getPriorityWeight(type) {
  return PRIORITY_WEIGHTS[type] ?? 0;
}

export function sortByPriority(notifications) {
  return [...notifications].sort((a, b) => {
    const priorityDiff = getPriorityWeight(b.notification_type) - getPriorityWeight(a.notification_type);
    if (priorityDiff !== 0) {
      return priorityDiff;
    }

    const dateA = new Date(a.timestamp).getTime();
    const dateB = new Date(b.timestamp).getTime();
    return dateB - dateA;
  });
}

export function getTopPriorityNotifications(notifications, topN) {
  const sorted = sortByPriority(notifications);
  return sorted.slice(0, topN);
}
