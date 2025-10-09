const Input = ({ label, id, className = '', inputClassName = '', ...inputProps }) => {
  const wrapperClass = ['spark-field', className].filter(Boolean).join(' ');
  const fieldClass = ['spark-input', inputClassName].filter(Boolean).join(' ');

  return (
    <label className={wrapperClass}>
      {label && <span className="spark-field__label">{label}</span>}
      <input id={id} className={fieldClass} {...inputProps} />
    </label>
  );
};

export default Input;
