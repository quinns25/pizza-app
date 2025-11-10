import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Spinaci Pizza",
    ingredients: "Tomato, mozzarella, spinach and ricotta cheese",
    price: 10,
    image: "/pizzas/spinaci.jpg",
  },
  {
    name: "Funghi Pizza",
    ingredients: "Tomato, mozzarella, mushrooms and garlic",
    price: 12,
    image: "/pizzas/funghi.jpg",
  },
  {
    name: "Margherita Pizza",
    ingredients: "Tomato, mozzarella, and fresh basil",
    price: 9,
    image: "/pizzas/margherita.jpg",
  },
  {
    name: "Focaccia Pizza",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    image: "/pizzas/focaccia.jpg",
  },
  {
    name: "Prosciutto Pizza",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    image: "/pizzas/prosciutto.jpg",
  },
  {
    name: "Salamino Pizza",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 18,
    image: "/pizzas/salamino.jpg",
  },
];

function App() {
  const currentHour = new Date().getHours();
  const isOpen = currentHour >= 10 && currentHour < 22;

  return (
    <div className="container">
      <Header isOpen={isOpen} />
      <Menu />
      <Footer isOpen={isOpen} />
    </div>
  );
}

function Header({ isOpen }) {
  return (
    <header className="header">
      <h1 className="restaurant-name">Quinn's Pizza Co.</h1>
      {isOpen && <p className="tagline">Authentic Italian Cuisine</p>}
    </header>
  );
}

function Menu() {
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      <div className="pizza-list">
        {pizzaData.map((pizza, index) => (
          <Pizza
            key={index}
            name={pizza.name}
            ingredients={pizza.ingredients}
            price={pizza.price}
            image={pizza.image}
          />
        ))}
      </div>
    </main>
  );
}

function Pizza({ name, ingredients, price, image }) {
  const [isFavourite, setIsFavourite] = useState(false);

  return (
    <div className="pizza">
      <img src={image} alt={name} />
      <h2 className="pizza-name">{name}</h2>
      <p className="ingredients">{ingredients}</p>
      <p className="price">${price}</p>
      <button
        className={`favourite-btn ${isFavourite ? "favourited" : ""}`}
        onClick={() => setIsFavourite(!isFavourite)}
      >
        {isFavourite ? "❤️" : "🤍"} Favourite
      </button>
    </div>
  );
}

function Order({ isOpen }) {
  return (
    <div className="order">
      <p>{isOpen ? "We’re currently open" : "Sorry, we’re closed"}</p>
      <button className="btn" disabled={!isOpen}>
        Order Now
      </button>
    </div>
  );
}

function Footer({ isOpen }) {
  return (
    <footer className="footer">
      <Order isOpen={isOpen} />
    </footer>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);





// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

