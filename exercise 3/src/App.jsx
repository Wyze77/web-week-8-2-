import React, { useState } from "react";
import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  { product: "Banana", price: 54.6, quantity: 3 },
  { product: "Computer", price: 100.5, quantity: 4 },
  { product: "Table", price: 1070, quantity: 3 },
];

export default function App() {
  const [orders, setOrders] = useState(ORDERS);

  const handleQuantityChange = (index, delta) => {
    const updatedOrders = orders.map((order, i) => {
      if (i === index) {
        return { ...order, quantity: order.quantity + delta };
      }
      return order;
    });
    setOrders(updatedOrders);
  };

  // Compute total price dynamically
  const total = orders
    .reduce((sum, order) => sum + order.price * order.quantity, 0)
    .toFixed(2);

  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((order, index) => (
          <OrderCard 
            key={index} 
            order={order}
            onIncrement={() => handleQuantityChange(index, 1)}
            onDecrement={() => handleQuantityChange(index, -1)}
          />
        ))}
      </div>

      <CheckoutButton total={total} />
    </>
  );
}