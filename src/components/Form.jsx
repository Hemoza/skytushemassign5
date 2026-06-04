import { useEffect, useState } from 'react';
import InputField from './InputField.jsx';

const STORAGE_KEY = 'form-validation-app-data';

const initialValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: ''
};

function validateField(name, value, values) {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return 'This field is required.';
  }

  if (name === 'email') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(trimmedValue)
      ? ''
      : 'Enter a valid email address.';
  }

  if (name === 'password') {
    const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
    return strongPassword.test(value)
      ? ''
      : 'Use 8+ characters with uppercase, lowercase, number, and symbol.';
  }

  if (name === 'confirmPassword') {
    return value === values.password ? '' : 'Passwords must match.';
  }

  return '';
}

function validateForm(values) {
  return Object.keys(values).reduce((errors, fieldName) => {
    errors[fieldName] = validateField(fieldName, values[fieldName], values);
    return errors;
  }, {});
}

function Form() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('');

  // Restore saved form values once when the app loads.
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setValues({ ...initialValues, ...parsedData });
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  // Keep localStorage in sync so user input survives a page reload.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
  }, [values]);

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };

    setValues(nextValues);
    setErrors(validateForm(nextValues));
    setStatus('');
  }

  function handleBlur(event) {
    const { name } = event.target;

    setTouched((currentTouched) => ({
      ...currentTouched,
      [name]: true
    }));

    setErrors(validateForm(values));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateForm(values);
    const allTouched = Object.keys(values).reduce((currentTouched, fieldName) => {
      currentTouched[fieldName] = true;
      return currentTouched;
    }, {});
    const hasErrors = Object.values(nextErrors).some(Boolean);

    setErrors(nextErrors);
    setTouched(allTouched);

    if (hasErrors) {
      setStatus('Please fix the highlighted fields before submitting.');
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    setStatus('Form submitted successfully. Your details are saved locally.');
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setStatus('');
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <form className="validation-form" onSubmit={handleSubmit} noValidate>
      <InputField
        label="Full name"
        name="fullName"
        value={values.fullName}
        placeholder="Alex Morgan"
        error={errors.fullName}
        touched={touched.fullName}
        onChange={handleChange}
        onBlur={handleBlur}
        autoComplete="name"
      />

      <InputField
        label="Email address"
        name="email"
        type="email"
        value={values.email}
        placeholder="alex@example.com"
        error={errors.email}
        touched={touched.email}
        onChange={handleChange}
        onBlur={handleBlur}
        autoComplete="email"
      />

      <InputField
        label="Password"
        name="password"
        type="password"
        value={values.password}
        placeholder="Create a strong password"
        error={errors.password}
        touched={touched.password}
        onChange={handleChange}
        onBlur={handleBlur}
        autoComplete="new-password"
      />

      <InputField
        label="Confirm password"
        name="confirmPassword"
        type="password"
        value={values.confirmPassword}
        placeholder="Repeat your password"
        error={errors.confirmPassword}
        touched={touched.confirmPassword}
        onChange={handleChange}
        onBlur={handleBlur}
        autoComplete="new-password"
      />

      <div className="actions">
        <button className="primary-button" type="submit">
          Submit
        </button>
        <button className="secondary-button" type="button" onClick={handleReset}>
          Reset
        </button>
      </div>

      {status && (
        <p className={status.includes('successfully') ? 'status success' : 'status warning'}>
          {status}
        </p>
      )}
    </form>
  );
}

export default Form;
