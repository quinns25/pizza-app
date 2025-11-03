import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

function App(){
  return (
    <div>
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header(){
  return (
    <header>
      <h1 style={{ color: "pink", fontSize: "48px", textTransform: "uppercase" }}>
        Quinn's Pizza Co.
      </h1>
    </header>
  );
} 
function Menu(){
  return (
    <div className="menu">
      <h2>Our Menu</h2>
      <PizzaSpinaci />
      <PizzaFunghi />
    </div>
  );
}

function PizzaSpinaci(){
  return (
    <div className="pizza">
      <img src="/pizzas/spinaci.jpg" alt="Spinaci Pizza" />
      <h2>Spinaci Pizza</h2>
      <p>Tomato, mozarella, spinach and ricotta cheese</p>
      <p>$10</p>
      <button className="btn">Order Now</button>
    </div>
  );
}

function PizzaFunghi(){
  return (
    <div className='pizza'>
      <img src="/pizzas/funghi.jpg" alt="Funghi Pizza" />
      <h2>Funghi Pizza</h2>
      <p>Tomato, mozzarella, mushrooms and garlic</p>
      <p>$12</p>
      <button className="btn">Order Now</button>
    </div>
  );
}

function Footer() {
  const currentHour = new Date().getHours(); // gets hour (0-23)
  const isOpen = currentHour >= 10 && currentHour < 22; // 10am–10pm

  return (
    <footer className="footer">
      {isOpen ? "We’re currently open" : "Sorry we’re closed"}
    </footer>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

