import React from 'react';

import { useModalNotification } from './hooks/useModalNotification';
import Layout from './components/layout/Layout';

const App= () => {
  const { showToast, showConfirmation, showModal } = useModalNotification();

  const handleSuccessToast = () => {
    showToast({
      title: 'Success!',
      message: 'Your action was completed successfully.',
      type: 'success',
    });
  };

  const handleErrorToast = () => {
    showToast({
      title: 'Error!',
      message: 'Something went wrong. Please try again.',
      type: 'error',
    });
  };

  const handleConfirmation = () => {
    showConfirmation({
      title: 'Delete Item',
      content: 'Are you sure you want to delete this item? This action cannot be undone.',
      type: 'warning',
      onConfirm: () => {
        showToast({
          title: 'Deleted!',
          message: 'The item has been deleted successfully.',
          type: 'success',
        });
      },
      onCancel: () => {
        showToast({
          title: 'Cancelled',
          message: 'The item was not deleted.',
          type: 'info',
        });
      },
    });
  };

  const handleCustomModal = () => {
    showModal({
      title: 'Custom Modal',
      content: 'This is a custom modal with different configuration.',
      type: 'info',
      confirmText: 'Proceed',
      cancelText: 'Go Back',
      onConfirm: () => {
        showToast({
          title: 'Proceeded!',
          message: 'You chose to proceed with the action.',
          type: 'success',
        });
      },
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Modal & Notification System
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={handleSuccessToast}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
            >
              Show Success Toast
            </button>
            
            <button
              onClick={handleErrorToast}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
            >
              Show Error Toast
            </button>
            
            <button
              onClick={handleConfirmation}
              className="bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-yellow-700 transition-colors"
            >
              Show Confirmation
            </button>
            
            <button
              onClick={handleCustomModal}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Show Custom Modal
            </button>
          </div>

          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Features:</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>Custom modal system with portals</li>
              <li>Toast notifications with auto-dismiss</li>
              <li>Accessible with proper ARIA attributes</li>
              <li>Global state management with Zustand</li>
              <li>TypeScript support</li>
              <li>Tailwind CSS styling</li>
              <li>Multiple notification types</li>
              <li>Confirmation dialogs</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;