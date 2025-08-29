import React from 'react'
type CartItem = {
    id: number,
    name: string,
    price: number,
    quantity: number
}
const cartItems: CartItem[] = [
    { id: 1, name: "Sản phẩm A", price: 100000, quantity: 2 },
    { id: 2, name: "Sản phẩm B", price: 200000, quantity: 1 },
];
export default function ShoppingCart() {
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price*item.quantity), 0)
  return (
    <div style={{ width: "400px", margin: "20px auto" }}>
      <h2>Giỏ hàng</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {cartItems.map((item) => (
          <li
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
              padding: "8px",
              border: "1px solid #ddd",
              borderRadius: "8px",
            }}
          >
            <div>
              <strong>{item.name}</strong> <br />
              Giá: {item.price.toLocaleString()}đ
            </div>
            <div>
              SL: {item.quantity} <br />
              Thành tiền: {(item.price * item.quantity).toLocaleString()}đ
            </div>
          </li>
        ))}
      </ul>
      <h3 style={{ textAlign: "right" }}>
        Tổng cộng: {totalPrice.toLocaleString()}đ
      </h3>
    </div>
  )
}
