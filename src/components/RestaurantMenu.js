import { useParams } from "react-router";
import { ShimmerCard } from "./Shimmer";
import { useState } from "react";
import { useRestaurantMenu } from "../utils/useRestaurantMenu";
import { RestaurantMenuCategory } from "./RestaurantMenuCategory";
import restaurantData from "../jsonDATA/restarantData.json";
export const RestaurantMenu = () => {
  const { id } = useParams();

  const [showIndex, setShowIndex] = useState(null);

  const restarant = useRestaurantMenu(id);

  if (!restarant) {
    return (
      <div>
        <h1>Loading...</h1>
        <ShimmerCard />
      </div>
    );
  }

  return (
    <div className="text-center margin-20 my-6">
      <h1 className="text-3xl font-bold mb-4">{restarant.restaurantName}</h1>
      <h3 className="font-bold text-2xl">Menu</h3>
      <ul>
        {restarant.menu &&
          restarant.menu.map((item, index) => (
            <li key={index} className="p-2 m-2 border-b border-gray-300">
              < RestaurantMenuCategory  
              item={item} 
              showItems={index === showIndex ? true : false} 
              setShowIndex={()=> setShowIndex(index)} />
            </li>
          ))}
      </ul>
    </div>
  );
};
