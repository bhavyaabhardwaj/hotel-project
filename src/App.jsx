import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "./Home";
import HotelDetail from "./HotelDetail";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/hotel/:id" element={<HotelDetail/>}/>

</Routes>

</BrowserRouter>

)

}

export default App;