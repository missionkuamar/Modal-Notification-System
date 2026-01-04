import React from 'react';

interface ModalBodyProps {
  content: string;
}

const ModalBody: React.FC<ModalBodyProps> = ({ content }) => {
  return (
    <div className="p-6">
      <p className="text-gray-600">{content}</p>
    </div>
  );
};

export default ModalBody;