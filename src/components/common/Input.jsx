const Input = ({ label, id, ...inputProps }) => {
  return (
    <label style={{ display: 'block' }}>
      {label && <span style={{ display: 'block', marginBottom: 4 }}>{label}</span>}
      <input id={id} {...inputProps} />
    </label>
  );
};

export default Input;
