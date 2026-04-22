import React from 'react';

function Team() {
    return ( 
        <div>
             <div className="container">
      <div className="row p-5 mb-5 mt-5 border-top" >
        <h1 className="fs-2 text-center">
         People
        </h1>
      </div>
      <div className="row p-5 mt-5  ">
        <div className="col-6 bm-9 text-center">
           <img src='media\nithinKamath.jpg' style={{borderRadius:"70%" ,width:"50%"}} alt='Team'/>
           <h4 className='mt-4'>Nithin Kamath</h4>
           <h5 className='mt-2'>Founder, CEO</h5>
        </div>
        <div className="col-6">
          <p>
          Nithin bootstrapped and founded Zerodha in 2010 to overcome
the hurdles he faced during his decade long stint as a trader.
Today, Zerodha has changed the landscape of the Indian broking
industry.
          </p>
          <p>
         He is a member of the SEBI Secondary Market Advisory
Committee (SMAC) and the Market Data Advisory Committee
(MDAC).
          </p>
          <p>
          Playing basketball is his zen.
          </p>
          <p>contact us</p> <a src></a>

        </div>
      </div>
    </div>
        </div>
     );
}

export default Team;