import React from 'react';
import ReactDOM from 'react-dom/client';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useCookies } from 'react-cookie';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import './index.css';
import HomePage from './landing-page/home/HomePage';
import Signup from './landing-page/signup/Signup';
import Login from './landing-page/Login';

import PricingPage from './landing-page/pricing/PricingPage';
import AboutPage from './landing-page/about/AboutPage';
import ProductsPage from './landing-page/products/ProductsPage';
import SupportPage from './landing-page/support/SupportPage';
import Navbar from './landing-page/Navbar';
import Footer from './landing-page/Footer';
import NotFound from './landing-page/NotFound';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path='/' element={<HomePage/>}/>
    
    <Route path='/signup' element={<Signup/>} />
    <Route path='/login' element={<Login/>}/>
    <Route path='/about' element={<AboutPage/>} />
    <Route path='/product' element={<ProductsPage/>} />
    <Route path='/pricing' element={<PricingPage/>} />
    <Route path='/support' element={<SupportPage/>} />
    <Route path='*' element={<NotFound/>} />
  </Routes>
  <Footer/>
  </BrowserRouter>

);

