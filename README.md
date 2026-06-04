# Form Validation App

A Vite + ReactJS app that validates form fields in real time with plain CSS only.

## Features

- Real-time validation with `onChange` and `onBlur`.
- Required field validation.
- Email format validation.
- Password strength validation.
- Dynamic error messages and invalid field styles.
- Submission blocking when validation fails.
- Form data saved to `localStorage` and restored on reload.
- React Hooks: `useState` and `useEffect`.
- Component structure: `Form`, `InputField`, and `ErrorMessage`.
- Responsive modern UI using CSS only.

## Project Structure

```text
form-validation-app/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── components/
        ├── ErrorMessage.jsx
        ├── Form.jsx
        └── InputField.jsx
```

## Setup Instructions

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal, usually:

   ```text
   http://localhost:5173/
   ```

## Validation Rules

- Full name: required.
- Email address: required and must match a standard email format.
- Password: required, at least 8 characters, and must include uppercase, lowercase, number, and symbol.
- Confirm password: required and must match the password.

## Notes

The app stores only the visible form field values in browser `localStorage` for assignment purposes. In production, passwords should not be saved in browser storage.
