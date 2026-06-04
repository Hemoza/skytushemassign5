import Form from './components/Form.jsx';

function App() {
  return (
    <main className="app-shell">
      <section className="app-panel" aria-labelledby="form-title">
        <div className="intro">
          <p className="eyebrow">React Hooks + Local Storage</p>
          <h1 id="form-title">Form Validation App</h1>
          <p>
            Enter your details below. The form checks input as you type and when
            you leave each field.
          </p>
        </div>
        <Form />
      </section>
    </main>
  );
}

export default App;
