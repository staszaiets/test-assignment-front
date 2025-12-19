import cn from 'classnames';
import styles from './Button.module.scss';
import { ButtonHTMLAttributes, FC } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'big';
};

const Button: FC<ButtonProps> = ({ variant = 'primary', size = 'big', className, children, type = 'button', ...props }) => {
  return (
    <button
      type={type}
      className={cn(
        styles.button,
        styles[variant],
        styles[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
