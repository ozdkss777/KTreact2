import React, { useState } from 'react';

export default function Reg() {
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!firstname || !lastname || !email || !password) {
      alert("Заполните все поля");
      return;
    }

    try {
      const response = await fetch(`http://localhost:9000/api/user/registration`, {
        method: "POST",
        headers: { 'Content-Type': "application/json" },
        body: JSON.stringify({ firstname, lastname, email, password })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Ошибка регистрации");

      localStorage.setItem("token", data.token);
      alert("Успешная регистрация!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className='auth_box'>
      <input type='text' placeholder='Имя' onChange={(e) => setFirstName(e.target.value)} />
      <input type='text' placeholder='Фамилия' onChange={(e) => setLastName(e.target.value)} />
      <input type='email' placeholder='Почта' onChange={(e) => setEmail(e.target.value)} />
      <input type='password' placeholder='Пароль' onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleRegister}>Зарегистрироваться</button>
    </div>
  );
}