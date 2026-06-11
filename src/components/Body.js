import { CardComponent, CardComponentForQuotes, withPromotedLabel } from "./RestaurantCard";
import { ShimmerCard } from "./Shimmer";
import { useState, useEffect, useContext } from "react";
import { useOnlineStatus } from "../utils/useOnlineStatus";
import { Link } from "react-router";
import restaurantData from "../jsonDATA/restarantData.json";
import { UserContext } from "../utils/UserContext";

export const BodyComponent = () => {
  const [restaurantList, setRestaurantList] = useState(restaurantData);
  const [filteredRestaurantList, setFilteredRestaurantList] =
    useState(restaurantData);
  const [quotesList, setQuotesList] = useState([]);
  const [searchText, setSearchText] = useState("");

  // Generate the enhanced component ONCE outside the render cycle
const PromotedCardComponent = withPromotedLabel(CardComponent);

  console.log("filtered lenght");

  const handleTopRated = (data) => {
    const topRatedRestaurants = data.filter(
      (restaurant) => restaurant.rating >= 4.0,
    );
    console.log("topRatedRestaurants", topRatedRestaurants);
    return topRatedRestaurants;
  };

  useEffect(() => {
    const data = fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch("https://dummyjson.com/quotes");
      const data = await response.json();
      setQuotesList(data.quotes);
      console.log("Fetched restaurant data:", data);
    } catch (error) {
      console.error("Error fetching restaurant data:", error);
    }
  };

  console.log("BodyComponent rendered");

  const getOnlineStatus = useOnlineStatus();

  const { loggedInUser,setUserName } = useContext(UserContext);

  if (!getOnlineStatus) {
    return (
      <div>
        <h1>Offline, Please check your internet connection!</h1>
      </div>
    );
  }

  if (quotesList.length === 0) {
    return <ShimmerCard />;
  }

  return (
    <div className="body">
      <div className="filter flex">
        <div className="search m-4 p-4">
          <div className="search-container flex">
            <input
              className="search-input border p-2 m-2 rounded"
              type="text"
              placeholder="Search restaurants..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button
              className="search-button bg-blue-500 text-white p-2 m-2 rounded"
              onClick={() => {
                console.log("Search button clicked with text:", searchText);
                const filteredRestarants = restaurantList.filter((restaurant) =>
                  restaurant.restaurantName
                    .toLowerCase()
                    .includes(searchText.toLowerCase()),
                );
                setFilteredRestaurantList(filteredRestarants);
              }}
            >
              Search
            </button>

            <button
              className="filter-button bg-green-500 text-white p-2 m-2 rounded"
              onClick={() => {
                setRestaurantList(restaurantData);
                console.log("All Restaurants");
              }}
            >
              All Restaurants
            </button>

            <button
              className="filter-button bg-yellow-300 text-white p-2 m-2 rounded hover:bg-yellow-600"
              onClick={() => {
                setFilteredRestaurantList(handleTopRated(restaurantList));
                console.log("Top Rated");
              }}
            >
              Top Rated
            </button>
            <div  className="search m-2 p-2">
              <label >User Name : </label>
               <input
              className="search-input border p-2 m-2 rounded"
              type="text"
              value={loggedInUser}
              onChange={(e)=>{
                setUserName(e.target.value);
              }}
            />
            </div>
            
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center">
        {filteredRestaurantList.map((restaurant) =>{
            return (
          <Link to={`/restaurant/${restaurant.id}`} key={restaurant.id}>
            {
                restaurant.promoted ? <PromotedCardComponent restaurant={restaurant} /> : <CardComponent restaurant={restaurant} />
            }
          </Link>
        )
        }
        )}
      </div>
      <div className="flex flex-wrap justify-center">
        {quotesList.map((quote) => (
          <CardComponentForQuotes key={quote.id} quote={quote} />
        ))}
      </div>
    </div>
  );
};
