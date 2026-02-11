import React from 'react';

interface FoodItemProps {
    id: number;
    name: string;
    description: string;
    price: number;
    onSelect: (id: number) => void;
}

const FoodItem: React.FC<FoodItemProps> = ({ id, name, description, price, onSelect }) => {
    return (
        <div className="food-item">
            <h3>{name}</h3>
            <p>{description}</p>
            <p>Price: ${price.toFixed(2)}</p>
            <button onClick={() => onSelect(id)}>Select</button>
        </div>
    );
};

export default FoodItem;