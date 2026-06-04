import ErrorMessage from './ErrorMessage.jsx';

function InputField({
  label,
  name,
  type = 'text',
  value,
  placeholder,
  error,
  touched,
  onChange,
  onBlur,
  autoComplete
}) {
  const hasError = Boolean(error && touched);
  const errorId = `${name}-error`;

  return (
    <div className="field-group">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        className={hasError ? 'invalid' : ''}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
        onChange={onChange}
        onBlur={onBlur}
        autoComplete={autoComplete}
      />
      <ErrorMessage id={errorId} message={hasError ? error : ''} />
    </div>
  );
}

export default InputField;
