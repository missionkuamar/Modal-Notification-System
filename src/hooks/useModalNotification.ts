import { useModalNotificationStore } from '../stores/modalNotificationStore';

export const useModalNotification = () => {
  const {
    openModal,
    closeModal,
    confirmModal,
    addNotification,
    removeNotification,
  } = useModalNotificationStore();

  const showToast = (config: {
    title: string;
    message: string;
    type?: 'info' | 'warning' | 'error' | 'success';
    duration?: number;
  }) => {
    addNotification({
      title: config.title,
      message: config.message,
      type: config.type || 'info',
      duration: config.duration,
    });
  };

  const showConfirmation = (config: {
    title: string;
    content: string;
    onConfirm: () => void;
    onCancel?: () => void;
    confirmText?: string;
    cancelText?: string;
    type?: 'info' | 'warning' | 'error' | 'success';
  }) => {
    openModal({
      title: config.title,
      content: config.content,
      onConfirm: config.onConfirm,
      onCancel: config.onCancel,
      confirmText: config.confirmText,
      cancelText: config.cancelText,
      type: config.type,
    });
  };

  return {
    showModal: openModal,
    closeModal,
    confirmModal,
    showToast,
    showConfirmation,
    removeNotification,
  };
};