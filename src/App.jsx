import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">

      <header className="header">
        <h1>My Website</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <main className="main">
        <h2>Welcome</h2>
        <p>
          This is the main section of the website.
        </p>
      </main>

      <footer className="footer">
        <p>© 2026 My Website. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;