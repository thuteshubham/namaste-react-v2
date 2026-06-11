import { useState, useEffect } from "react";

export const UserComponent = (user) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("UserComponent called with user:", user);

    const intervalId = setInterval(() => {
      console.log("Interval called with user");
    }, 1000);

    return () => {
        console.log("UserComponent unmounted with user");
        clearInterval(intervalId);
    };
  }, [user]);

  console.log("UserComponent called with user:", user);
  return (
    <div className="flex flex-col items-center bg-gray-100 p-5 rounded-lg shadow-md m-4" >
        <h2>Count: {count}</h2>
        <button onClick={ () => setCount(count + 1)}>Increment Count</button>
      <h3>Name: {user.name}</h3>
      <p>Email: shubham@example.com</p>
      <p>Phone: +1234567890</p>
    </div>
  );
};
