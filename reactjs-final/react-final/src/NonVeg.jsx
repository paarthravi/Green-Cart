import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchProducts } from "./store";
import './NonVeg.css';

function NonVeg() {
  const nonVegProducts = useSelector(state => state.products.NonVeg);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (!Array.isArray(nonVegProducts)) return <p>No products found.</p>;

  return (
    <div className="nonveg-page container">
      <h2 className="section-title">Non-Veg Products</h2>
      <ul className="product-list">
        {nonVegProducts.map((product, index) => (
          <li key={index} className="product-item">
            {product.image && (
              <img src={product.image} alt={product.name} className="product-img" />
            )}
            <div className="product-details">
              <span className="product-name">{product.name}</span>
              <span className="product-price">${product.price.toFixed(2)}</span>
            </div>
            <button
              className="add-to-cart-button"
              onClick={() => dispatch(addToCart(product))}
            >
              🛒 Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NonVeg;
