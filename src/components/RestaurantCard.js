
export const CardComponent = (props) => {
   const { restaurantName, rating, cuisines } = props.restaurant;
   console.log("CardComponent called with restaurant:", restaurantName);

    return (
        <div className="flex flex-col items-center bg-gray-100 p-5 rounded-lg shadow-md m-4 shadow-lime-100 hover:shadow-lime-400" >
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/ef/Restaurant_Logo.png" alt="Restaurant" />
            <h3>{restaurantName}</h3>
            <p>Rating: {rating}</p>
            <p>Cuisines: {cuisines}</p>
        </div>
    )
}

export const CardComponentForQuotes = (props) => {
   const { author, quote } = props.quote || {};
    return (
        <div className="flex flex-col items-center bg-gray-100 p-5 rounded-lg shadow-md m-4 w-60 shadow-amber-200 hover:shadow-amber-950" >
            <h3>{author}</h3>
            <p>{quote}</p>
        </div>
    )
}



// 1. The HOC function (Note the "with" naming convention)
export const withPromotedLabel = (Component) => {
    
    // 2. Returns a brand new functional component
    return (props) => {
        // You can still access props here when the component is eventually rendered
        const { restaurant } = props; 
        
        return (
            <div className="relative">
                <label className="absolute top-0 left-0 bg-green-500 text-white p-2 rounded-md">Promoted</label>
                {/* 3. Render the original component passing all props through */}
                <Component restaurant={restaurant} />
            </div> 
        );
    };
};

