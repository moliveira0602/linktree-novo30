import React from 'react';
import { CloseIcon } from './icons/CloseIcon';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-orange-100 rounded-lg border-2 sm:border-4 border-black shadow-[4px_4px_0px_#000000] w-full max-w-md p-6 relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4 flex-shrink-0">
          <h2 className="text-2xl font-extrabold text-black">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-orange-200 transition-colors"
            aria-label="Close modal"
          >
            <CloseIcon className="w-6 h-6 text-black" />
          </button>
        </div>
        <div className="text-black max-h-[70vh] overflow-y-auto pr-2">
          {children}
        </div>
      </div>
    </div>
  );
};