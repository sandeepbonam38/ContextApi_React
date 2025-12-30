import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import Home from './Components/Home';
import CartPage from './Components/CartPage';
import CartContext from './Components/CartContext';

function App() {
  return (
    
    <BrowserRouter>
    <CartContext>

     <Header />
     <div className="App">
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
      </div>

      </CartContext>

     </BrowserRouter>
  );
}

export default App;
