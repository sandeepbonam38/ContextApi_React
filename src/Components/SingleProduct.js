import { useContext } from 'react';
import { Cart } from '../Components/CartContext';

const SingleProduct = ({ prod }) => {
  const { cart, setCart } = useContext(Cart);

  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
  };

  return (
    <div className="products">
      <img src={prod.image} alt={prod.name} onError={handleImageError} />

      <div className="productDesc">
        <span style={{ fontWeight: 700 }}>{prod.name}</span>
        <span>₹ {parseFloat(prod.price).toFixed(2)}</span>
      </div>

      <button
        className="add"
        onClick={() => setCart([...cart, prod])}
        disabled={cart.some(item => item.id === prod.id)}
      >
        {cart.some(item => item.id === prod.id) ? "In Cart" : "Add to Cart"}
      </button>

      <button
        className="add"
        onClick={() => setCart(cart.filter(item => item.id !== prod.id))}
        style={{ backgroundColor: 'red', marginTop: '10px' }}
        disabled={!cart.some(item => item.id === prod.id)}
      >
        Remove from Cart
      </button>
    </div>
  );
};

export default SingleProduct;
