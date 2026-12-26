import React, { useState } from 'react';

export default function AddPodcast() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [cover, setCover] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = async () => {
    if (!title || !description || !cover || !audioUrl || !duration) {
      alert("Заполните все поля");
      return;
    }

    const data = { title, description, cover, audioUrl, duration };

    try {
      const response = await fetch(`http://localhost:9000/api/podcast/podcast`, {
        method: "POST",
        headers: { 'Content-Type': "application/json" },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        alert("Подкаст добавлен!");
      } else {
        throw new Error("Ошибка");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className='form-container'>
      <h1>Добавление подкаста</h1>
      
      <div className='form-group'>
        <input type="text" placeholder="Заголовок" onChange={(e) => setTitle(e.target.value)} />
        <input type="text" placeholder="Описание" onChange={(e) => setDescription(e.target.value)} />
        <input type="text" placeholder="Обложка (URL)" onChange={(e) => setCover(e.target.value)} />
        <input type="text" placeholder="Аудио (URL)" onChange={(e) => setAudioUrl(e.target.value)} />
        <input type="number" placeholder="Длительность" onChange={(e) => setDuration(e.target.value)} />
      </div>
      
      <button onClick={handleSubmit} className="submit-btn">Добавить</button>
    </div>
  );
}