import React from 'react'
import ReactDOM from 'react-dom/client'
import {createBrowserRouter,RouterProvider,} from "react-router-dom";
import App from './App.jsx'


// bootstrap css
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';


// fonts and icons
import Home from './home/Home.jsx';
import About from './About/About.jsx';
import Contact from './Contact/Contact.jsx';
import Login from './Login.jsx';
import Signup from './Signup.jsx';
import UploadProducts from "./Shop/UploadProducts";
import AdminDashboard from './AdminDashboard.jsx';
import AllProducts from "./components/AllProducts";
import Cart from "./Shop/Cart.jsx";
import ProductPage from "./Shop/ProductPage.jsx";
import Registre from "./home/Registre.jsx";
import Products from "./Products";
import CategoriesPage from "./CategoriesPage.jsx";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProductDetails from "./components/ProductDetails";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children:[
      {path: "/",element: <Home/>},
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      {path : "/signup" , element: <Signup/>},
      {path : "/login" , element: <Login/>},
      {path : "/upload" , element:<UploadProducts /> },
      {path : "/admin" , element:<AdminDashboard/> },
      {path : "/allproducts" ,element :<AllProducts/>},
      {path : "/cart"         ,element :<Cart/>},
      { path:"/shop/:id" ,element:<ProductPage />},
      {path:"/registre", element: <Registre/>},
      {path:"/products" ,element:<Products />},
       {path:"/CategoriesPage" ,element:<CategoriesPage />},
      {path:"/contact" ,element:<ToastContainer position="top-right" autoClose={3000} />},
      {path:"/images" ,element :<images/>},
     {path:"/product/:id" ,element:<ProductDetails  />}
    ]
  },
]);


ReactDOM.createRoot(document.getElementById('root')).render(
  <RouterProvider router ={router}/>
);





