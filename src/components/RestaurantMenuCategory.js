import { ItemList } from "./ItemList";
import { useState } from "react";
export const RestaurantMenuCategory = ({ item, showItems, setShowIndex }) => {

    const [isOpen, setIsOpen] = useState(false);
        const hanldeCLick = () => {
            console.log("Clicked on category:", item.category);
            setShowIndex();
            setIsOpen(!isOpen);
        }
    return (
        <div className="w-6/12 m-auto bg-gray-100 shadow-lg p-4" >
            <div className="flex justify-between w-full p-4 border-2 border-gray-200 cursor-pointer" onClick={hanldeCLick}>
            <span className="font-bold text-xl">{item.category} ({item.items.length})</span>
            <span className="font-bold text-xl">&darr;</span>
            </div>
            { showItems &&  isOpen && <ItemList items={item.items} /> }
        </div>
    )
}