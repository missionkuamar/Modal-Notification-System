import React from 'react';
import ReactDOM from 'react-dom';
import { useModalNotificationStore } from '../../../stores/modalNotificationStore';
import Notification from './Notification';

const NotificationContainer: React.FC = () => {
  const { notifications, removeNotification } = useModalNotificationStore();

  if (notifications.length === 0) return null;

  return ReactDOM.createPortal(
    <div 
      className="fixed top-4 right-4 z-50 space-y-3 w-80 max-w-full"
      aria-live="polite"
      aria-atomic="true"
    >
      {notifications.map((notification) => (
        <Notification
          key={notification.id}
          notification={notification}
          onClose={() => removeNotification(notification.id)}
        />
      ))}
    </div>,
    document.body
  );
};

export default NotificationContainer;