import React from 'react';
import ReactDOM from 'react-dom/client';

function App(){
  return (
    <div>
      <Header />
      <Pizza />
    </div>
  );
}

function Header(){
  return (
    <header>
      <h1>Andy's Pizza Co.</h1>
    </header>
  );
} 

function Pizza(){
  return (
    <div>
      <img src="/pizzas/spinaci.jpg" alt="Yummy Pizza" />
      <h2>Spinaci Pizza</h2>
      <p>Tomato,mozarella,spinach and ricotta cheese</p>
      <p>10</p>
    </div>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

