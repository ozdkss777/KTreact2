import React from 'react';

export default function Cart({ cart, removeFromCart }) {
  return (
    <div>
      {cart.length === 0 ? (
        <h1>Корзина пуста</h1>
      ) : (
        cart.map(elem => (
          <div className='cart_card' key={elem._id}>
            <img src={elem.image} alt={elem.title} />
            <h2>{elem.title}</h2>
            <p>{elem.price}₽</p>
            <button onClick={() => removeFromCart(elem._id)}>❌</button>
          </div>
        ))
      )}
    </div>
  );
}