import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";
export const ItemList = (props) => {
    console.log("ItemList called with items:", props.items);

    const dispatch = useDispatch();

    const handleAddToCart = (item) => {
        console.log("Add to cart button clicked for item:", item.itemName);
        //dispatch an action to add the item to the cart
        dispatch(addItem(item));
    }
    return (
        <div className="w-9/12 m-auto bg-gray-100 shadow-lg p-4 border-gray-200 flex justify-between border-2 text-left" >
            <ul>
                {
                props.items.map((item, index)=>{
                    return(
                        <div key={index}>
                            <li  className="flex justify-between w-full p-4 border-2 border-gray-200">
                            <span className="font-bold text-xl">{item.itemName}</span> &nbsp; &nbsp; &nbsp; 
                            <span className="font-bold text-xl">$ {item.price}</span>
                        </li>
                        <button className="add-to-cart-btn bg-green-500 text-white p-2 m-2 rounded" onClick={() => handleAddToCart(item)}>
                            +
                        </button>
                        </div>
                        
                    )
                })
            }
            </ul>
            
        </div>

    )
}
