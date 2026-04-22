import React from 'react';

function Hero() {
    return (  
        
       <div className='container p-5 mb-5' > 
          <div clasName='row' >
           <img src='media/homeHero.png' alt='Hero Imege' width={1400} className='mb-5'/>\
          <h1 className='mt-5 text-center'>Invest In everything</h1>
          <p className='text-center'>Online Plateform to invest in stocks , derivatives, mutual funds </p>
          <button className='p-1 btn btn-primary fs-5 mb-5 d-block mx-auto  ' style={{ width:'20%' , margin:'0 auto'}}>Signup Now</button>
          </div>
       </div>
    );
}

export default Hero;