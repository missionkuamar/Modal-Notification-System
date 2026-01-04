import React from 'react';
import ReactDOM from 'react-dom';
import { useModalNotificationStore } from '../../../stores/modalNotificationStore';
import ModalHeader from './ModalHeader';

import ModalFooter from './ModalFooter';
import ModalBody from './ModaBody';

const Modal: React.FC = () => {
  const { modal, closeModal, confirmModal } = useModalNotificationStore();

  if (!modal.isOpen) return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={closeModal}
      />
      
      {/* Modal */}
      <div 
        className="relative bg-white rounded-lg shadow-xl w-full max-w-md mx-4 max-h-[90vh] overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <ModalHeader title={modal.title} onClose={closeModal} />
        <ModalBody content={modal.content} />
        <ModalFooter 
          onConfirm={confirmModal}
          onCancel={closeModal}
          confirmText={modal.confirmText}
          cancelText={modal.cancelText}
          type={modal.type}
        />
      </div>
    </div>,
    document.body
  );
};

export default Modal;