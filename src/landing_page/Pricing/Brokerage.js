import React from 'react';

function Brokerage(){
    return(
           <div className="container">
      <div className="row p-5 mb-5 mt-5 border-top">
        <div className='col-9'>
        <h1 className='fs-3 text-primary ' >Brokerage Calculator</h1>
        <ul className='text-muted p-4'>
 <li className='pb-3'>Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order.</li>

 <li className='pb-3'>Digital contract notes will be sent via e-mail.</li>

 <li className='pb-3'>Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.</li>

 <li className='pb-3'>For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).</li>

 <li className='pb-3'>For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).</li>

 <li className='pb-3'>If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</li>
        </ul>
        </div>

          <div className='col-3'>
        <h1 className='fs-3 text-primary ' >List of Charges</h1>
        </div>


      </div>
    </div>
    )
}

export default Brokerage;