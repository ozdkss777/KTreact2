import './App.css';
import { Route , Routes , Link } from 'react-router-dom';
import PodcastPage from './components/PodcastPage';
import Cart from './components/Cart';

import About from './components/About';

import { useEffect, useState } from 'react';

import Auth from './components/Auth';
import Reg from './components/Reg';
import AddPodcast from './components/AddPodcast';
import PodcastList from './components/PodcastList';

  function App() {
  const [cart , setCart] = useState([])

  const savePhones =  JSON.parse(localStorage.getItem("cart")) || []
  

  const addToCart = (phone) =>{
      setCart([...cart , phone])
      console.log(cart);
  }

  useEffect(() =>{
    if (cart.length > 0) {
      localStorage.setItem("cart" , JSON.stringify(cart))
    }
  }, [cart])
  return (
    <div className="App">
      <header>
        <div className='logo'></div>
        <div className='navigation'>
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
          <Link to="#">Contacts</Link>
          <Link to='/cart'>Cart</Link>
          <Link to='/reg'>Reg</Link>
          <Link to='/auth'>Auth</Link>
          <Link to="/addPodcast">добавление  товара</Link>
        </div>
        <div className='btns_header'></div>
      </header>
      
      <main>
        <Routes>
          <Route path='/' element={<PodcastList addToCart={addToCart}/> }/>
          <Route path='/about' element={<About/>}/>
          <Route path='/podcast/:id' element={<PodcastPage/>}/>
          <Route path='/cart' element={<Cart cart={savePhones}/>}/>
          <Route path='/auth' element={<Auth/>}/>
          <Route path='/reg' element={<Reg/>}/>
          <Route path='addPodcast' element={<AddPodcast/>}/>
        </Routes>
      </main>
    </div>
  );
}

export default App;
