import React from 'react';
import Banner from './Banner';
import Registre from './Registre';
import Customers from './Customers';
import AboutUs from './AboutUs';
import Sponsor from './Sponsor';
import AllProducts from "../components/AllProducts";

const Home = () => {
  return (
    <div>
      <Banner />

      <AllProducts />

      <Customers />

      <Registre />

      <br />
      <br />

      <AboutUs />

      <br />
      <br />

      <Sponsor />
    </div>
  );
};

export default Home;