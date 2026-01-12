import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { socketService } from '../services/socket.service';
import { message as antdMessage } from 'antd';
import axios from 'axios';

export interface Notification {
  _id: string;
  recipientId: string;
  recipientType: 'EMPLOYEE' | 'RECEPTIONIST' | 'VISITOR';
  visitId?: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  isConnected: boolean;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  fetchNotifications: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
  token?: string;
  userId?: string;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children, token, userId }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/notifications`, {
        withCredentials: true,
      });
      
      if (response.data.success) {
        setNotifications(response.data.data.notifications);
        setUnreadCount(response.data.data.unreadCount);
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  useEffect(() => {
    if (!token || !userId) {
      socketService.disconnect();
      setIsConnected(false);
      return;
    }

    const socket = socketService.connect(token);
    setIsConnected(true);

    fetchNotifications();

    socket.on('notification', (notification: Notification) => {
      console.log('📬 New notification received:', notification);
      
      setNotifications((prev) => [notification, ...prev]);
      setUnreadCount((prev) => prev + 1);

      antdMessage.info({
        content: notification.message,
        duration: 4,
      });
    });

    socket.on('visit:update', (visitData: any) => {
      console.log('📝 Visit updated:', visitData);
    });

    socket.on('visitor:checkin', (visitData: any) => {
      console.log('👋 Visitor checked in:', visitData);
    });

    socket.on('visitor:checkout', (visitData: any) => {
      console.log('👋 Visitor checked out:', visitData);
    });

    return () => {
      socket.off('notification');
      socket.off('visit:update');
      socket.off('visitor:checkin');
      socket.off('visitor:checkout');
      socketService.disconnect();
      setIsConnected(false);
    };
  }, [token, userId]);

  const markAsRead = async (notificationId: string) => {
    try {
      await axios.patch(
        `${import.meta.env.VITE_BASE_URL}/notifications/${notificationId}/read`,
        {},
        { withCredentials: true }
      );

      setNotifications((prev) =>
        prev.map((n) => (n._id === notificationId ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.patch(
        `${import.meta.env.VITE_BASE_URL}/notifications/read-all`,
        {},
        { withCredentials: true }
      );

      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
    }
  };

  const deleteNotification = async (notificationId: string) => {
    try {
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/notifications/${notificationId}`, {
        withCredentials: true,
      });

      setNotifications((prev) => prev.filter((n) => n._id !== notificationId));
      
      const wasUnread = notifications.find((n) => n._id === notificationId)?.isRead === false;
      if (wasUnread) {
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Failed to delete notification:', error);
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        isConnected,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        fetchNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
