
const heading = React.createElement(
    "h1",
    {id: "heading", xyz: "abc"},
     "Hello worlds from react!");


const heading2 = React.createElement(
    "h2",
    {id: "heading2"},
     "Hello worlds from react!");
const child =  React.createElement(
        "div",
        {id: "child"},
        [heading,  
        heading2]
    )

const parent = React.createElement(
    "div",
    {id: "parent"},
   child
);    

console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);