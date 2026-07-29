import React from 'react';
import { classNames } from '../../utils/helpers';
import './ui.css';

const Input = React.forwardRef(function Input({ className, ...rest }, ref) {
  return <input ref={ref} className={classNames('gp-input', className)} {...rest} />;
});

export default Input;
