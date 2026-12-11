//1 Normal Create Element
import React from "react";
import ReactDOM from "react-dom/client";
const element = <h1>Hello, HCL Coders</h1>

//React.createElement("h1",null,"Hello HCL Coders")

ReactDOM.createRoot(document.getElementById('root')).render(element)