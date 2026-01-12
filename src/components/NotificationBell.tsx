import React from 'react';
import { Badge, Dropdown, List, Button, Empty, Typography, Divider, Tooltip } from 'antd';
import { BellOutlined, DeleteOutlined, CheckOutlined } from '@ant-design/icons';
import { useNotifications } from '../context/NotificationContext';
import { useTranslation } from 'react-i18next';
import moment from 'moment';

const { Text } = Typography;

const NotificationBell: React.FC = () => {
  const { t } = useTranslation();
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();

  const handleNotificationClick = async (notificationId: string, isRead: boolean) => {
    if (!isRead) {
      await markAsRead(notificationId);
    }
  };

  const handleDelete = async (e: React.MouseEvent, notificationId: string) => {
    e.stopPropagation();
    await deleteNotification(notificationId);
  };

  const getNotificationIcon = (type: string) => {
    const iconMap: Record<string, string> = {
      VISIT_REQUEST: '📋',
      VISITOR_ARRIVED: '👋',
      VISIT_APPROVED: '✅',
      VISIT_REJECTED: '❌',
      VISIT_ASSIGNED: '👤',
      VISITOR_CHECKED_IN: '🚪',
      VISITOR_CHECKED_OUT: '🚶',
    };
    return iconMap[type] || '📬';
  };

  const dropdownContent = (
    <div className="notification-dropdown" style={{ width: 380, maxHeight: 500, overflow: 'auto' }}>
      <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text strong style={{ fontSize: 16 }}>{t('notifications.title')}</Text>
        {unreadCount > 0 && (
          <Button type="link" size="small" onClick={markAllAsRead}>
            {t('notifications.markAllAsRead')}
          </Button>
        )}
      </div>
      <Divider style={{ margin: 0 }} />
      
      {notifications.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t('notifications.noNotifications')}
          style={{ padding: '40px 0' }}
        />
      ) : (
        <List
          itemLayout="horizontal"
          dataSource={notifications.slice(0, 10)}
          renderItem={(notification) => (
            <List.Item
              style={{
                padding: '12px 16px',
                cursor: 'pointer',
                backgroundColor: notification.isRead ? 'transparent' : '#f0f5ff',
                transition: 'background-color 0.3s',
              }}
              onClick={() => handleNotificationClick(notification._id, notification.isRead)}
              actions={[
                <Tooltip title={t('common.delete')}>
                  <Button
                    type="text"
                    size="small"
                    icon={<DeleteOutlined />}
                    onClick={(e) => handleDelete(e, notification._id)}
                    danger
                  />
                </Tooltip>,
              ]}
            >
              <List.Item.Meta
                avatar={
                  <span style={{ fontSize: 24 }}>
                    {getNotificationIcon(notification.type)}
                  </span>
                }
                title={
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text strong={!notification.isRead}>{notification.message}</Text>
                    {!notification.isRead && (
                      <Badge color="blue" />
                    )}
                  </div>
                }
                description={
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {moment(notification.createdAt).fromNow()}
                  </Text>
                }
              />
            </List.Item>
          )}
        />
      )}
      
      {notifications.length > 10 && (
        <>
          <Divider style={{ margin: 0 }} />
          <div style={{ padding: '12px 16px', textAlign: 'center' }}>
            <Button type="link" size="small">
              {t('notifications.viewAll')}
            </Button>
          </div>
        </>
      )}
    </div>
  );

  return (
    <Dropdown
      overlay={dropdownContent}
      trigger={['click']}
      placement="bottomRight"
      overlayStyle={{ position: 'fixed' }}
    >
      <Badge count={unreadCount} offset={[-5, 5]} size="small">
        <Button
          type="text"
          icon={<BellOutlined style={{ fontSize: 20 }} />}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        />
      </Badge>
    </Dropdown>
  );
};

export default NotificationBell;
