import React,{lazy, Suspense, useEffect, useState} from "react";
import ReactDOM from "react-dom/client";
import { HeaderComponent } from "./components/Header";
import { BodyComponent } from "./components/Body";
import { AboutComponent } from "./components/About";
import { ContactUsComponent } from "./components/ContactUs";
import { RestaurantMenu } from "./components/RestaurantMenu";
import { CartComponent } from "./components/Cart";
import { ErrorComponent } from "./components/Error";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import { UserContext } from "./utils/UserContext";
import { Provider } from "react-redux";
import { appStore } from "./utils/appStore";

const AppLayout = () => {

  const [userName, setUserName] = useState();

  useEffect(()=>{
    const data = {
      name: "Shubham Thute",
    }

    setUserName(data.name);
  }, []);


  return (
    <Provider store={appStore}>
      <UserContext.Provider value={{ loggedInUser: userName, setUserName }}>
      <div className="app"> 
        <HeaderComponent />
        <Outlet />
      </div>
    </UserContext.Provider>
    </Provider>
    
  )
}


const Grocery = lazy(() => import("./components/Grocery"));
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <BodyComponent />,
      },
      {
        path: "/about",
        element: <AboutComponent />,
      },
      {
        path: "/contact",
        element: <ContactUsComponent />,
      },
      {
        path: "restaurant/:id",
        element: <RestaurantMenu />,
      },
      {
        path: "/grocery",
        element: <Suspense fallback={<h1>Loading...</h1>}><Grocery /></Suspense>,
      },
     {
        path: "/cart",
        element: <CartComponent />,
      },
    ],
    errorElement: <ErrorComponent />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);
