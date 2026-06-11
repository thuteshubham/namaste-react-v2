import { useRouteError } from "react-router";
export const ErrorComponent = () => {
  const error = useRouteError();
  console.log("error message", error);
  return (
    <div className="error"> 
        <h1>{error.status} - {error.statusText}</h1>  
    </div>
  )
}