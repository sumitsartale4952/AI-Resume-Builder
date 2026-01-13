import React from 'react';
import { FaCheck, FaExclamationCircle, FaTimes } from 'react-icons/fa';

const Toast = ({ message, type = 'success', onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const typeStyles = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500',
  };

  const icons = {
    success: <FaCheck />,
    error: <FaTimes />,
    warning: <FaExclamationCircle />,
    info: <FaTimes />,
  };

  return (
    <div className={`fixed top-4 right-4 ${typeStyles[type]} text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 animate-slideIn`}>
      {icons[type]}
      <span>{message}</span>
    </div>
  );
};

export default Toast;
