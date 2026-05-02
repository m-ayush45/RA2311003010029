import React, { createContext, useContext, useState, useEffect } from "react";
import { fetchNotifications } from "../services/notificationService";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [readIds, setReadIds] = useState(() => {
    const saved = localStorage.getItem("readIds");
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadNotifications = async (params) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNotifications(params);
      setNotifications(data.notifications || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = (id) => {
    setReadIds((prev) => {
      const updated = [...new Set([...prev, id])];
      localStorage.setItem("readIds", JSON.stringify(updated));
      return updated;
    });
  };

  const markAllAsRead = () => {
    const allIds = notifications.map((n) => n.ID);
    setReadIds((prev) => {
      const updated = [...new Set([...prev, ...allIds])];
      localStorage.setItem("readIds", JSON.stringify(updated));
      return updated;
    });
  };

  const isRead = (id) => readIds.includes(id);

  useEffect(() => { loadNotifications(); }, []);

  return (
    <NotificationContext.Provider value={{ notifications, loading, error, loadNotifications, markAsRead, markAllAsRead, isRead }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => useContext(NotificationContext);