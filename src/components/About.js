import { UserComponent } from "./User";
import  UserClass from "./UserClass";
export const AboutComponent = () => {
    return (
        <div className="about">
            <h1>About Us</h1>
            <p>We are a restaurant discovery platform that helps you find the best restaurants in your city. We provide you with detailed information about the restaurants, including their ratings, cuisines, and reviews from other customers.</p>
            <UserComponent name="Shubham Thute" />
            <UserClass name="Shubham Thute2" />
        </div>
    )
}