function ErrorMessage({ message, id }) {
  if (!message) {
    return null;
  }

  return (
    <p className="error-message" id={id} role="alert">
      {message}
    </p>
  );
}

export default ErrorMessage;
