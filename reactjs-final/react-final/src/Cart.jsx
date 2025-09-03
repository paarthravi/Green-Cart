import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  addPurchase,
  clearCart,
} from "./store";
import "./Cart.css";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const [discount, setDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);

  const calculateTotalWithDiscount = () => {
    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const discountAmount = (total * discount) / 100;
    const couponAmount = (total * couponDiscount) / 100;
    const netAmount = total - discountAmount - couponAmount;

    return { total, discountAmount, couponAmount, netAmount };
  };

  const applyCoupon = () => {
    switch (couponCode.toUpperCase()) {
      case "RAVI10":
        setCouponDiscount(10);
        break;
      case "RAVI20":
        setCouponDiscount(20);
        break;
      case "RAVI30":
        setCouponDiscount(30);
        break;
      default:
        alert("Invalid coupon code");
        setCouponDiscount(0);
    }
  };

  const handleCompletePurchase = () => {
    const { netAmount } = calculateTotalWithDiscount();
    const purchaseDate = new Date().toLocaleDateString();

    const purchaseDetails = {
      date: purchaseDate,
      items: [...cartItems],
      totalAmount: Number(netAmount),
    };

    dispatch(clearCart());
    dispatch(addPurchase(purchaseDetails));
  };

  const { total, discountAmount, couponAmount, netAmount } =
    calculateTotalWithDiscount();

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.name}>
              <p className="item-name">
                <strong>{item.name}</strong>
              </p>
              <p>Price: ${item.price.toFixed(2)}</p>
              <p>Quantity: {item.quantity}</p>

              <div className="item-controls">
                <button
                  onClick={() =>
                    dispatch(incrementQuantity({ name: item.name }))
                  }
                >
                  +
                </button>
                <button
                  onClick={() =>
                    dispatch(decrementQuantity({ name: item.name }))
                  }
                >
                  -
                </button>
                <button
                  className="remove-btn"
                  onClick={() =>
                    dispatch(removeFromCart({ name: item.name }))
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="totals">
        <h3>Total: ${total.toFixed(2)}</h3>

        <div className="discount-buttons">
          <button onClick={() => setDiscount(10)}>Apply 10% Discount</button>
          <button onClick={() => setDiscount(20)}>Apply 20% Discount</button>
          <button onClick={() => setDiscount(30)}>Apply 30% Discount</button>
        </div>

        <p>Discount Amount: ${discountAmount.toFixed(2)} ({discount}%)</p>

        <div className="coupon-section">
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder="Enter coupon code"
          />
          <button onClick={applyCoupon}>Apply Coupon</button>
        </div>

        <p>Coupon Discount: ${couponAmount.toFixed(2)} ({couponDiscount}%)</p>
        <h3>Net Amount: ${netAmount.toFixed(2)}</h3>

        <button
          className="complete-btn"
          onClick={handleCompletePurchase}
        >
          ✅ Complete Purchase
        </button>
      </div>
    </div>
  );
};

export default Cart;
