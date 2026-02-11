import React from 'react';
import FoodList from '../components/FoodList';
import Cart from '../components/Cart';

const Home: React.FC = () => {
    return (
        <div>
            <h1>Sourdough Food Delivery</h1>
            <FoodList />
            <Cart />
        </div>
    );
};

export default Home;