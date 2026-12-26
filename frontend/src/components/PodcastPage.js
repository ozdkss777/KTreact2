

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function PodcastPage() {
  const { id } = useParams();
  const [podcast, setPodcast] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/podcast/podcast/${id}`)
      .then(res => res.json())
      .then(data => setPodcast(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!podcast) return <h2>Загрузка...</h2>;

  return (
    <div className='card'>
      <h1>{podcast.title}</h1>
      <img src={podcast.image} alt={podcast.title} />
      <p>{podcast.description}</p>
      <p>Цена: {podcast.price}₽</p>
      <audio controls src={podcast.audioUrl}></audio>
    </div>
  );
}
