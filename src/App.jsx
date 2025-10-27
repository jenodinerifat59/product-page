import React, { useEffect, useState } from "react";
import "./App.css"; 

const App = () => {
  let [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <h1>All Products</h1>

      <div className="products-container">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <h2 className="titale">{item.title}</h2>
            <p className="price">${item.price}</p>
            {/* <p className="category">{item.category}</p> */}
            <p>{item.description.substring(0, 60)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
