import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchProducts } from "./store";
import './Veg.css';

function Veg() {
  const { Veg: vegProducts = [], status, error } = useSelector(state => state.products);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === 'loading') return <p>Loading products...</p>;
  if (status === 'failed') return <p>Error: {error || "Failed to load products."}</p>;
  if (!Array.isArray(vegProducts)) return <p>No products found.</p>;

  return (
    <div className="veg-page container">
      <h2 className="section-title">Veg Products</h2>
      <ul className="product-list">
        {vegProducts.map((product, index) => (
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

export default Veg;
