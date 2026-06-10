import React from 'react';
import PropTypes from 'prop-types';
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';

const Alert = ({ 
  type = 'info', 
  message = '', 
  title = '',
  onClose = null,
  className = '',
}) => {
  const types = {
    success: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', Icon: CheckCircle },
    error: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', Icon: AlertCircle },
    warning: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-800', Icon: AlertTriangle },
    info: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', Icon: Info },
  };

  const config = types[type];
  const { bg, border, text, Icon } = config;

  return (
    <div className={`${bg} ${border} border rounded-lg p-4 flex items-start gap-3 ${className}`}>
      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${text}`} />
      <div className="flex-1">
        {title && <h3 className={`font-semibold ${text}`}>{title}</h3>}
        {message && <p className={`text-sm ${text} ${title ? 'mt-1' : ''}`}>{message}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`${text} opacity-70 hover:opacity-100 text-xl leading-none`}
        >
          ×
        </button>
      )}
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(['success', 'error', 'warning', 'info']),
  message: PropTypes.string,
  title: PropTypes.string,
  onClose: PropTypes.func,
  className: PropTypes.string,
};

export default Alert;
