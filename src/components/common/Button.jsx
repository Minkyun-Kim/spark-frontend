const Button = ({ children, variant = 'primary', className = '', type = 'button', ...buttonProps }) => {
  const classes = ['spark-button', `spark-button--${variant}`, className].filter(Boolean).join(' ');

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
};

export default Button;
