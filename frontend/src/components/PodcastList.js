import React, { useEffect, useState } from 'react'
import PodcastCard from './PodcastCard';


export default function PodcastList({addToCart}) {
  const [podcast , setPodcast] = useState([])
  console.log(podcast);
  
  useEffect(()=>{
    fetch(`http://localhost:9000/api/podcast/podcast`).then((res)=>{
      if (!res.ok) {
        throw new Error("Ошибка загрузки подкаста")
        
      } 
      return res.json()
      
    }).then((data)=>{
        setPodcast(data)
    })
  }, [])
  
  
  return (
    <div className='podcast_list'>
        <h1>Товары</h1>
        <div className='podcast_cards'>
          {
            podcast.map(elem =>{
              return(
                <PodcastCard key={elem.id} elem={elem} addToCart={addToCart} />
              )
            })
          }
        </div>
    </div>
    )
  }