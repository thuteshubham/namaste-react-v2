import { useSelector } from "react-redux";
import { ItemList } from "./ItemList";
import { useDispatch } from "react-redux";
import { clearCart } from "../utils/cartSlice";

export const CartComponent = () => {

    const cartItems = useSelector((store) => store.cart.items);
    console.log("Cart items from store in CartComponent:", cartItems);
    const dispatch = useDispatch();

    

    const handleClearCart = () =>{
        console.log("Clear cart button clicked");
        dispatch(clearCart());

    }
    return (
        <div className="w-6/12 m-auto bg-gray-100 shadow-lg p-4 text-center" >
            <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
            <ItemList items={cartItems} />
           <div>
            <span>
                <button className="checkout-btn bg-green-500 text-white p-2 m-2 rounded" 
                onClick={()=>handleClearCart()}>
                    clear cart
                </button>
            </span>
           </div>
        </div>
    )
}