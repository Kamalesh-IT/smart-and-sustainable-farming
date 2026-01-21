import React from 'react';

const AlertBox = ({ type = 'info', title, message, onClose }) => {
  const styles = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: '✅',
      iconBg: 'bg-green-100',
      iconText: 'text-green-600',
      titleText: 'text-green-900',
      messageText: 'text-green-700'
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: '❌',
      iconBg: 'bg-red-100',
      iconText: 'text-red-600',
      titleText: 'text-red-900',
      messageText: 'text-red-700'
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: '⚠️',
      iconBg: 'bg-yellow-100',
      iconText: 'text-yellow-600',
      titleText: 'text-yellow-900',
      messageText: 'text-yellow-700'
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: 'ℹ️',
      iconBg: 'bg-blue-100',
      iconText: 'text-blue-600',
      titleText: 'text-blue-900',
      messageText: 'text-blue-700'
    }
  };

  const style = styles[type] || styles.info;

  return (
    <div className={`${style.bg} border ${style.border} rounded-lg p-4 mb-4`}>
      <div className="flex items-start">
        <div className={`${style.iconBg} rounded-full p-2 mr-3`}>
          <span className="text-xl">{style.icon}</span>
        </div>
        <div className="flex-1">
          {title && (
            <h4 className={`font-semibold ${style.titleText} mb-1`}>{title}</h4>
          )}
          <p className={`text-sm ${style.messageText}`}>{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className={`${style.iconText} hover:opacity-70 ml-3`}
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default AlertBox;
