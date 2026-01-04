import { create } from 'zustand';
import { ModalNotificationStore, ModalState, Notification } from '../types';

const initialModalState: ModalState = {
  isOpen: false,
  title: '',
  content: '',
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  type: 'info',
};  

export const useModalNotificationStore = create<ModalNotificationStore>((set, get) => ({
  modal: initialModalState,
  notifications: [],

  openModal: (config) => {
    set({
      modal: {
        ...config,
        isOpen: true,
        confirmText: config.confirmText || 'Confirm',
        cancelText: config.cancelText || 'Cancel',
        type: config.type || 'info',
      },
    });
  },

  closeModal: () => {
    const { modal } = get();
    modal.onCancel?.();
    set({ modal: { ...initialModalState } });
  },

  confirmModal: () => {
    const { modal } = get();
    modal.onConfirm?.();
    set({ modal: { ...initialModalState } });
  },

  addNotification: (notification) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNotification = { ...notification, id };
    
    set((state) => ({
      notifications: [...state.notifications, newNotification],
    }));

    if (notification.duration !== 0) {
      setTimeout(() => {
        get().removeNotification(id);
      }, notification.duration || 5000);
    }
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((notification) => notification.id !== id),
    }));
  },
}));