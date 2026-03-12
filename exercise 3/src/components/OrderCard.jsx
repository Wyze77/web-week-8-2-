import React from "react";

export default function OrderCard({ order, onIncrement, onDecrement }) {
  const isZero = order.quantity === 0;

  return (
    <div className="order">
      <div>
        <h4>{order.product}</h4>
        <small>$ {order.price}</small>
      </div>

      <div className="order-quantity">
        <div 
          className={`order-button ${isZero ? "disable" : ""}`} 
          onClick={!isZero ? onDecrement : undefined}
        >
          -
        </div>
        <h4>{order.quantity}</h4>
        <div className="order-button" onClick={onIncrement}>
          +
        </div>
      </div>
    </div>
  );
}