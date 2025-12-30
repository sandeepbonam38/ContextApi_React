import { useState } from 'react';
// import faker from 'faker';
import { faker } from '@faker-js/faker';
import SingleProduct from './SingleProduct';
import './Styles.css';


faker.seed(100);
const Home = () => {
  const productsArray = Array.from({ length: 20 }, () => ({
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    price: faker.commerce.price(),
    image: faker.image.url(), // ✅ FIXED
  }));

    const [products] = useState(productsArray);
    
    return (
        <div className="productContainer"> 
            {products.map((prod) => (
            <SingleProduct key={prod.id} prod={prod}/>
            ))}
        </div>
    );
};

export default Home;