import { useState, useEffect, useContext } from "react";
import { LOGO_URL } from "../utils/constant";
import { Link } from "react-router";
import { useOnlineStatus } from "../utils/useOnlineStatus";
import { UserContext } from "../utils/UserContext";
import { useSelector } from "react-redux";


export const HeaderComponent = () => {

    const [buttonText, setButtonText] = useState("Login");

    const { loggedInUser } = useContext(UserContext);
    console.log("Logged in user from context:", loggedInUser);

    useEffect(() => {
        console.log("useEffect called from HeaderComponent");
    });

    const getOnlineStatus =  useOnlineStatus();

    //subscribe to the store and get the cart items
    const cartItems = useSelector((store) => store.cart.items);
    console.log("Cart items from store:", cartItems);
    

  return (
    <div className="flex justify-between bg-pink-100 shadow-lg">
        <div className="w-80">
            <img src={LOGO_URL} alt="logo" />
        </div>
       <div className="flex items-center">
        <ul className="flex p-4 m-4">
            <li className="px-4 py-2 hover:bg-gray-200"><Link to="/grocery">Grocery</Link></li>
            <li className="px-4 py-2 hover:bg-gray-200"> <Link to="/">Home</Link></li>           
            <li className="px-4 py-2 hover:bg-gray-200"><Link to="/about">About</Link></li>
            <li className="px-4 py-2 hover:bg-gray-200"> <Link to="/contact">ContactUs</Link></li>
             <li className="px-4 py-2 hover:bg-gray-200"> <Link to="/cart">cart ({cartItems.length})</Link></li>
            <button className="login-btn px-4" onClick={
                ()=> {
                    console.log("Login button clicked");
                    buttonText === "Logout" ? setButtonText("Login") : setButtonText("Logout");
                }
            }>{buttonText}</button>
            <li className="px-4 py-2 hover:bg-gray-200">{
                getOnlineStatus ? "online" : "offline"
            }</li>
            <li className="px-4 py-2 hover:bg-gray-200">{loggedInUser}</li>
        </ul>
       </div>
      
  </div>
  )
}

