import React from 'react';
import { classNames } from '../../utils/helpers';
import './ui.css';

const VARIANTS = {
  primary: 'gp-btn-primary',
  ghost: 'gp-btn-ghost',
  outline: 'gp-btn-outline',
  danger: 'gp-btn-danger',
};

const Button = React.memo(function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className,
  ...rest
}) {
  return (
    <button
      className={classNames('gp-btn', VARIANTS[variant], `gp-btn-${size}`, className)}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
});

export default Button;
