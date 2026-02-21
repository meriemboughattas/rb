import React from 'react'; 

interface typeprop{
    name:String;
}


const Greeting = ({ name }:typeprop) => { 


return <div>Hello, {name}!</div>;
 };
 export default Greeting;