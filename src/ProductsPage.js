import { useEffect, useState } from "react";
import { getProducts, addItemToCart, createCart } from "./api";

//export default function ProductsPage() {
//  const [products, setProducts] = useState([]);
//  const [cart, setCart] = useState(null);
//  const userId = 1; // assume logged-in user
//
//  useEffect(() => {
//    getProducts().then(setProducts);
//    createCart(userId).then(setCart);
//  }, []);
//
//  async function handleAdd(productId) {
//    const updated = await addItemToCart(cart.id, productId, 1);
//    setCart(updated);
//    alert("Added to cart!");
//  }
//
//  return (
//    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//      {products.map((p) => (
//        <div key={p.id} className="border rounded-xl p-4 shadow-md">
//          <h2 className="font-bold text-lg">{p.name}</h2>
//          <p className="text-gray-600">${p.price.toFixed(2)}</p>
//          <button
//            onClick={() => handleAdd(p.id)}
//            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
//          >
//            Add to Cart
//          </button>
//        </div>
//      ))}
//    </div>
//  );
//}

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(null);

  const userId = 1;

  useEffect(() => {
    async function loadData() {
      const productsData = await getProducts();
      setProducts(productsData);

      const cartData = await createCart(userId);
      setCart(cartData);
    }
    loadData();
  }, []);

  async function handleAdd(productId) {
    const updatedCart = await addItemToCart(cart.id, productId, 1);
    setCart(updatedCart);
  }

  return (
    <div className="p-6">
      {/* PRODUCTS */}
      <h1 className="text-xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border p-4 rounded shadow">
            <h2 className="font-bold">{product.name}</h2>
            <p>Price: ${product.price}</p>

            <button
              onClick={() => handleAdd(product.id)}
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* CART */}
      <h1 className="text-xl font-bold mt-8">🛒 Cart Items</h1>

      {cart && cart.items && cart.items.length > 0 ? (
        <>
          <table className="mt-4 w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">Product</th>
                <th className="p-2 border">Price</th>
                <th className="p-2 border">Quantity</th>
                <th className="p-2 border">Total</th>
              </tr>
            </thead>

            <tbody>
              {cart.items.map((item) => (
                <tr key={item.id}>
                  <td className="p-2 border">{item.product.name}</td>
                  <td className="p-2 border">
                    ${item.product.price}
                  </td>
                  <td className="p-2 border">{item.quantity}</td>
                  <td className="p-2 border">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-right mt-4 font-bold text-lg">
            Total Cart Price: ${cart.totalPrice?.toFixed(2)}
          </div>
        </>
      ) : (
        <p className="mt-4 text-gray-500">Cart is empty</p>
      )}
    </div>
  );
}