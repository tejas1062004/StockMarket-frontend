import React from 'react';

function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src='media/largestBroker.svg'/>
                </div>
                <div className='col-6 p-5 mt-3'>
                    <h1>Largest Stock Broker In India</h1>
                    
                    <p>2+ million zeroda Client contribute to over the 15% of all retail order volumes in india daily by trading and inventing in</p>
                  
                  <div className='row'>
                    <div className='col-6'>
                    <ul>
                        <li>feture and option</li>
                        
                    </ul>
                    <ul>
                        <li>commodity derivatives</li>
                    </ul>
                     <ul>
                        <li>correctly derivatives</li>
                    </ul>
                    </div>
                                        <div className='col-6'>
                    <ul>
                        <li>Stocks & IPOs</li>
                        
                    </ul>
                    <ul>
                        <li>Direct Mutule Fund</li>
                    </ul>
                     <ul>
                        <li>Bond and Best Security</li>
                    </ul>
                    </div>
                    </div>

                    <img src='media\pressLogos.png' style={{width:"90%"}}></img>
                </div>
            </div>
        </div>
     );
}

export default Awards;