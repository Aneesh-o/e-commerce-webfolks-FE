import React from 'react';

const Notification = ({ msg, type }) => {
  const notificationStyles = {
    success: {
      bg: 'rgba(212, 175, 55, 0.1)',
      border: 'rgba(212, 175, 55, 0.3)',
      text: '#d4af37',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    error: {
      bg: 'rgba(239, 68, 68, 0.1)',
      border: 'rgba(239, 68, 68, 0.3)',
      text: '#ef4444',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  };

  const currentStyle = notificationStyles[type] || notificationStyles.success;

  return (
    <div
      className="fixed top-6 right-6 z-50 max-w-md w-full"
      style={{ fontFamily: "'Georgia', serif" }}
    >
      <div 
        className="flex items-start p-4 backdrop-blur-xl rounded-sm shadow-2xl"
        style={{
          background: currentStyle.bg,
          borderLeft: `4px solid ${currentStyle.border}`,
        }}
      >
        {/* Icon */}
        <div className="" style={{ color: currentStyle.text }}>
          {currentStyle.icon}
        </div>

        {/* Message Content */}
        <div className="flex-1 ml-4 mt-1">
          <h4 
            className="text-xs font-semibold tracking-[0.2em] mb-1"
            style={{ color: currentStyle.text }}
          >
            {type === 'success' ? 'SUCCESS' : 'ERROR'}
          </h4>
          <p className="text-sm leading-relaxed" style={{ color: '#f5f0e8' }}>
            {msg}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Notification;