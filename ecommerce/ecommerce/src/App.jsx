import { Route, Routes } from "react-router-dom";
import Navbar from "./Layout/Navbar";
import Home from "./Pages/Home";
import Product from "./Pages/Product";
import Footer from "./Layout/Footer";
import Shop from "./Pages/Shop";
import Collection from "./Pages/Collection";
import AboutUs from "./Compoents/Home/AboutUs";
import ContactPage from "./Compoents/Home/ContectPage";


const App = () => {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection/>}></Route>
          <Route path="/shop" element={<Shop/>}></Route>
          <Route path="/shop/:collection" element={<Shop/>}></Route>
          <Route path="/product/:id" element={<Product />} />
          <Route path="/about" element={<AboutUs/>}></Route>
          <Route path="/contact" element={<ContactPage/>}></Route>
        </Route>
      </Routes>
       
      <Footer />
    </>
  );
};

export default App;
