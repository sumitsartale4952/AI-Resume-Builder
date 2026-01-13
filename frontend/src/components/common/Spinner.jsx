import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const Spinner = ({ size = 'md', color = 'blue' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const colors = {
    blue: 'text-blue-600',
    white: 'text-white',
    gray: 'text-gray-400',
  };

  return (
    <div className="flex items-center justify-center">
      <FaSpinner className={`${sizes[size]} ${colors[color]} animate-spin`} />
    </div>
  );
};

export default Spinner;
