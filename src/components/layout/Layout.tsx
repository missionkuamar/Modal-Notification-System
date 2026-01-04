import React from 'react';
import Modal from '../ui/Modal/Modal';
import NotificationContainer from '../ui/Notification/NotificationContainer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      {children}
      <Modal />
      <NotificationContainer />
    </div>
  );
};

export default Layout;