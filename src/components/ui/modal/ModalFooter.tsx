import React from 'react';

interface ModalFooterProps {
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  type?: 'info' | 'warning' | 'error' | 'success';
}

const ModalFooter: React.FC<ModalFooterProps> = ({
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'info',
}) => {
  const getButtonStyles = (buttonType: 'confirm' | 'cancel') => {
    const baseStyles = 'px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
    
    if (buttonType === 'cancel') {
      return `${baseStyles} bg-gray-300 text-gray-700 hover:bg-gray-400 focus:ring-gray-500`;
    }

    const typeStyles = {
      info: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
      warning: 'bg-yellow-600 text-white hover:bg-yellow-700 focus:ring-yellow-500',
      error: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
      success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
    };

    return `${baseStyles} ${typeStyles[type]}`;
  };

  return (
    <div className="flex justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
      <button
        onClick={onCancel}
        className={getButtonStyles('cancel')}
      >
        {cancelText}
      </button>
      <button
        onClick={onConfirm}
        className={getButtonStyles('confirm')}
      >
        {confirmText}
      </button>
    </div>
  );
};

export default ModalFooter;