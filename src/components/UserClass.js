import React from "react";
import { UserContext } from "../utils/UserContext";

export default class UserClass extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            count : 0,
            userInfo : {   
                name: "Dummy Name",
                location: "Dummy Location",
                avatar_url: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Restaurant_Logo.png"
            }
        }
        console.log("Child constructor");
    }

    async componentDidMount() {
        console.log("Child componentDidMount");
        const data = await fetch("https://api.github.com/users/thuteshubham");
        const json = await data.json();
        console.log("getUserDate", json);
        this.setState({
            userInfo: json
        })
    }


  render() {
    console.log("Child render");
    return (
      <div className="flex flex-col items-center bg-gray-100 p-5 rounded-lg shadow-md m-4" >
        <h2>Count: {this.state.count}</h2>
        <div>
          <UserContext.Consumer>
            {
              (data) => {
                console.log("UserContext data in UserClass:", data);
                return <p>Logged in user: {data.loggedInUser}</p>
              }
            }
          </UserContext.Consumer>
        </div>
        <button onClick= {() =>
            this.setState({count: this.state.count + 1})
         }>Increment Count</button>
        <h3>Name: {this.state.userInfo.name}</h3>
         <p>Location: {this.state.userInfo.location}</p>
        <p>Email: shubham@example.com</p>
        <p>Phone: +1234567890</p>
        <img src={this.state.userInfo.avatar_url} alt="User Avatar" />
      </div>
    );
  }
}
