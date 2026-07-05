import { useState,useEffect } from "react";
import { Link } from "react-router-dom";

function Home(){

const [hotel,setHotel]=useState([]);

useEffect(()=>{

fetch("https://demohotelsapi.pythonanywhere.com/hotels/")
.then(res=>res.json())
.then(data=>setHotel(data.data));

},[])

return(

<div>

<h1>Hotel Listing</h1>

<div className="container">

{hotel.map((item)=>

<div className="card" key={item.id}>

<img src={item.thumbnail}/>

<div className="info">

<h2>{item.name}</h2>

<p>Location : {item.location}</p>

<p>Price : ₹ {item.price}</p>

<p>Rating : {item.rating}</p>

<Link to={"/hotel/"+item.id}>

<button>View Details</button>

</Link>

</div>

</div>

)}

</div>

</div>

)

}

export default Home;