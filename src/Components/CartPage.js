import {React, useState, useContext} from 'react';
import { Cart } from './CartContext';
import SingleProduct from './SingleProduct';
import './Styles.css';

const CartPage = () => {
    const  [total, setTotal] = useState();
    const { cart } = useContext(Cart);

    const totalItems = cart.length;
    const totalPrice = cart.reduce(
        (sum, item) => sum + Number(item.price),
        0
        );

    return (
        <div> 
            <span style={{ fontSize: 30 }}>Cart Items: {totalItems}</span>
            <br/>
            <span style={{ fontSize: 30 }}>Total: {totalPrice}</span>
            
            <div className="productContainer">
                 {
                    cart.map((item) => (
                        <SingleProduct prod={item} key={item.id} />
                    ))
                 }
            </div>

        </div>
    );
};

export default CartPage;