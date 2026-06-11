import { useEffect, useState } from "react";
import restaurantData from "../jsonDATA/restarantData.json"
export const useRestaurantMenu = (id) => {

     const [restarant, setRestarant] = useState(null);

    useEffect(() => {
        const restaurant = restaurantData.filter((item) => item.id == id); 
        console.log("Restaurant Data:", restaurant[0]);
        setRestarant(restaurant[0]);
    }, []);

    return restarant;
}