import React from 'react';
import '../button.scss';

const Button = ({
  as: Element = 'button',
  children,
  className = '',
  ...rest
}) => {
  return (
    <Element
      className={`normal-button ${className}`}
      {...rest}
    >
      {children}
    </Element>
  );
};

export default Button;
