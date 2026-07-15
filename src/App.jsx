import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>My Website</h1>

        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* Main */}
      <main className="main">
        <section className="section1">
          <h2>Section 1 - Home</h2>
          <p>Welcome to our website. We provide modern and creative web solutions.</p>
        </section>

        <section className="section2">
          <h2>Section 2 - About Us</h2>
          <p>We are a professional team creating websites with React, HTML, CSS, and JavaScript.</p>
        </section>

        <section className="section3">
          <h2>Section 3 - Services</h2>
          <p>We offer web design, front-end development, responsive websites, and UI/UX design.</p>
        </section>

        <section className="section4">
          <h2>Section 4 - Portfolio</h2>
          <p>Here you can see our latest projects and successful client work.</p>
        </section>

        <section className="section5">
          <h2>Section 5 - Team</h2>
          <p>Our team consists of experienced developers, designers, and project managers.</p>
        </section>

        <section className="section6">
          <h2>Section 6 - Testimonials</h2>
          <p>Our clients appreciate our quality, speed, and professional service.</p>
        </section>

        <section className="section7">
          <h2>Section 7 - Blog</h2>
          <p>Read articles about React, JavaScript, CSS, and the latest web technologies.</p>
        </section>

        <section className="section8">
          <h2>Section 8 - Pricing</h2>
          <p>Choose a pricing plan that best fits your project and budget.</p>
        </section>

        <section className="section9">
          <h2>Section 9 - FAQ</h2>
          <p>Find answers to the most frequently asked questions from our customers.</p>
        </section>

        <section className="section10">
          <h2>Section 10 - Contact</h2>
          <p>Email: info@example.com</p>
          <p>Phone: +998 90 123 45 67</p>
          <p>Address: Tashkent, Uzbekistan</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;