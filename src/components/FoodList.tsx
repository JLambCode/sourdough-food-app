import React, { useEffect, useState } from 'react';
import FoodItem from './FoodItem';
import { fetchFoodItems } from '../utils/api'; // Assume this function fetches food items from an API

const FoodList: React.FC = () => {
    const [foodItems, setFoodItems] = useState([]);
    const [selectedItems, setSelectedItems] = useState<number[]>([]);

    useEffect(() => {
        const getFoodItems = async () => {
            const items = await fetchFoodItems();
            setFoodItems(items);
        };
        getFoodItems();
    }, []);

    const toggleSelectItem = (id: number) => {
        setSelectedItems(prevSelected => 
            prevSelected.includes(id) 
                ? prevSelected.filter(itemId => itemId !== id) 
                : [...prevSelected, id]
        );
    };

    return (
        <div>
            <h2>Sourdough Food Items</h2>
            <ul>
                {foodItems.map(item => (
                    <FoodItem 
                        key={item.id} 
                        item={item} 
                        isSelected={selectedItems.includes(item.id)} 
                        onSelect={toggleSelectItem} 
                    />
                ))}
            </ul>
        </div>
    );
};

export default FoodList;