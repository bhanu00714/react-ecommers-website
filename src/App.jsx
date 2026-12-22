import { BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Drinks from "./Drinks";
import Cart from "./Cart";
import Orders from "./Orders";
import Navbar from "./Navbar";
import About from "./About";
import Register from "./Register";
import Login from "./Login";
function App(){
   
  return(
    <>
     {/* the browser router to implement single page application  */}
      <BrowserRouter>
        {/* maintaining all links in navbar component */}
        <Navbar></Navbar>

        {/* maintaining all routes */}
        <Routes>
          <Route path="/drinks" element={<Drinks/>}/>
          <Route path="/veg" element={<Veg/>}/>
          <Route path="/" element={<Home/>}/>
          <Route path="/nonveg" element={<Nonveg/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path="/orders" element={<Orders></Orders>}></Route>
          <Route path="/about" element={<About></About>}></Route>
          <Route path="/register" element={<Register></Register>}></Route>
          <Route path="/login" element={<Login></Login>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App;