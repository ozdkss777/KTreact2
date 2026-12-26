import React from 'react';
import { Link } from 'react-router-dom';

export default function PodcastCard({ elem, addToCart }) {
  return (
  
    <div className='card'>

      <Link to={`/podcast/${elem._id}`} className='card_link'>
        <img src={elem.image} alt={elem.title} />
        <h2>{elem.title}</h2>
        <p>{elem.price}₽</p>
      </Link>
      
  
      <button onClick={() => addToCart(elem)}>Add to cart</button>
    </div>
  );
}