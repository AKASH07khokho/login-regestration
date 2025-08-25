import { useState } from 'react';
import './App.css';

function App() {
  // State hooks
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Handle sign-up
  const handleSignUp = (e) => {
    e.preventDefault();
    // You can replace this with your API call or form handling logic
    console.log('Sign Up Info:', { name, email, password });
  };

  // Styles
  const styles = {
    container: {
      backgroundColor: '#ffffff',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      maxWidth: '400px',
      margin: '0 auto',
    },
    input: {
      display: 'block',
      width: '100%',
      margin: '10px 0',
      padding: '10px',
      borderRadius: '4px',
      border: '1px solid #ccc',
    },
    button: {
      backgroundColor: '#007BFF',
      color: 'white',
      padding: '10px 15px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      margin: '10px 5px 0 0',
    },
    loginButton: {
      backgroundColor: '#f1f1f1',
      color: '#333',
      padding: '10px 15px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
    },
    link: {
      textDecoration: 'none',
      color: '#007BFF',
    },
  };

  return (
    <div style={styles.container}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSignUp}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <input
          type="email"
          placeholder="Email id"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        <div>
          <a href="#forgot-password" style={styles.link}>Lost Password? Click Here!</a>
        </div>
        <button type="submit" style={styles.button}>Sign Up</button>
        <button type="button" style={styles.loginButton}>Login</button>
      </form>
    </div>
  );
}

export default App;

