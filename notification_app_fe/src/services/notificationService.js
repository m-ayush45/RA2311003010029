const API_URL = "http://localhost:5000/api/notifications";

export const fetchNotifications = async ({ page = 1, limit = 10, notification_type = "" } = {}) => {
  let url = `${API_URL}?page=${page}&limit=${limit}`;
  if (notification_type) url += `&notification_type=${notification_type}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch notifications");
  return res.json();
};

const PRIORITY_WEIGHT = { Placement: 3, Result: 2, Event: 1 };

export const getPriorityNotifications = (notifications, n = 10) => {
  return notifications.slice().sort((a, b) => {
    const wA = PRIORITY_WEIGHT[a.Type] || 0;
    const wB = PRIORITY_WEIGHT[b.Type] || 0;
    if (wB !== wA) return wB - wA;
    return new Date(b.Timestamp) - new Date(a.Timestamp);
  }).slice(0, n);
};