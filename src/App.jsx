import "./App.css";
import Allproducts from "./assets/components/Allproducts";
import Card_page from "./assets/components/card_page";
import Footer from "./assets/components/footer";
import Home from "./assets/components/home";
import Nav_bar from "./assets/components/Nav_bar";
import Producd_details from "./assets/components/product_details";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Login_page from "./assets/components/login_page";

function App() {
  return (
    <>
      <Router>
        <Nav_bar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/home' element={<Home />} />
            <Route path='/Products' element={<Allproducts />} />
            <Route path='/Account' element={<Login_page />} />
            <Route path='/cart_page' element={<Card_page />} />
            <Route path='/product_details' element={<Producd_details />} />
          </Routes>
      </Router>
      <Footer />


    </>
  )
}

export default App;
