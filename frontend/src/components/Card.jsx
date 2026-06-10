import React from 'react';
import PropTypes from 'prop-types';

const Card = ({ 
  children, 
  className = '', 
  header = null,
  footer = null,
  borderColor = 'border-gray-200',
  shadow = true,
  ...props 
}) => {
  const shadowClass = shadow ? 'shadow-lg' : '';
  const finalClassName = `bg-white rounded-xl ${borderColor} border ${shadowClass} overflow-hidden ${className}`;

  return (
    <div className={finalClassName} {...props}>
      {header && (
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          {header}
        </div>
      )}
      <div className="px-6 py-4">
        {children}
      </div>
      {footer && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  header: PropTypes.node,
  footer: PropTypes.node,
  borderColor: PropTypes.string,
  shadow: PropTypes.bool,
};

export default Card;
