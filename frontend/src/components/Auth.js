import React from 'react'
import { useState } from 'react';
import { useDispatch , useSelector } from 'react-redux'
import { useNavigate , Link } from 'react-router-dom'
import { loginUser } from '../../features/authSlice'
export default function Auth() {

    const dispatch = useDispatch()
    const navigate = useNavigate()

      const [email , setEmail] = useState("")
      const [password , setPassword] = useState("")
      console.log(email , password);
      
      const handleRegister = async() =>{
          if (!email || !password) {
              alert("Заполните все поля")
              return
          }

          const [email , setEmail] = useState('')
      const [password , setPassword] = useState('')
    
  
      const handleAuth = async ()=>{
          const result = await dispatch(loginUser({ email , password }))
          if (loginUser.fulfilled.match(result)) {
              navigate("/home")
          }
          
      }
      
      const data = { email , password}
      try {
      const response = await fetch("http://localhost:9000/api/user/login" , {
          method: "POST",
          headers: {
              'Content-Type': "application/json"
          },
          body: JSON.stringify(data)
      })
  
      const result = await response.json()
  
      if (!response.ok) {
          throw new Error(data.message || "Ошибка при регистрации")
      }
  
      localStorage.setItem("token" , data.token)
      
     
    } catch (error) {
      alert(error)
    }
  
  
  }

  return (
    <>
    
    <div className='auth_box'>
        <div>
            <label>Введите почту</label>
            <input type='email' placeholder='Почта' onChange={(e)=> setEmail(e.target.value)}/>
        </div>
        <div>
            <label>Введите пароль</label>
            <input type='password' placeholder='Пароль' onChange={(e)=> setPassword(e.target.value)}/>
        </div>
        <button onClick={()=> handleAuth()}>Войти</button>
    </div>
    
    
    </>
  )
}
