import { useEffect, useState } from "react";
import { getCart } from "./api";

export default function CartPage() {
  const [cart, setCart] = useState(null);
  const cartId = 1; // example

  useEffect(() => {
    getCart(cartId).then(setCart);
  }, []);

  if (!cart) return <p className="p-4">Loading cart...</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">🛒 Your Cart</h1>
      {cart.items && cart.items.length > 0 ? (
        <>
          <ul>
            {cart.items.map((item) => (
              <li key={item.id} className="border-b py-2 flex justify-between">
                <span>{item.product.name}</span>
                <span>x{item.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 font-bold">Total: ${cart.totalPrice?.toFixed(2)}</div>
        </>
      ) : (
        <p>No items in cart yet.</p>
      )}
    </div>
  );
}
