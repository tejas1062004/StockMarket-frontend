import React from 'react';
import Hero from './Hero';
import Awards from './Awards';
import Pricing from './Pricing';
import Stats from './Stats';
import Ecucation from './Education';

import OpenAccount from '../OpenAccount';
import Navbar from '../Navbar';
import Footer from '../Footer';

function HomePage() {
    return (
        <>
             
         <Hero/>
          <Awards/>
          <Stats/>
         <Pricing/> {/* <br></br><br></br><br></br><br></br><br></br><br></br> */}
         <Ecucation/>
         <OpenAccount/>
      
        </>
      );
}

export default HomePage;