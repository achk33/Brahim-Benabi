import { forwardRef } from 'react';
import { useTheme } from '~/components/theme-provider';
import { classes } from '~/utils/style';
import styles from './logo.module.css';

export const Logo = forwardRef(({ className, ...props }, ref) => {
  const { theme } = useTheme();

  return (
    <img
      className={classes(styles.logo, className)}
      src={theme === 'dark' ? '/white-logo.png' : '/black-logo.png'}
      alt="Ibrahym Benabi"
      width={36}
      height={36}
      ref={ref}
      {...props}
    />
  );
});
