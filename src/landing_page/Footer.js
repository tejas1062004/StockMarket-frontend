import React from 'react';

function Footer() {
    return (  
        <footer style={{backgroundColor:"rgba(250, 250, 250)"}}>
        <div className='container border-top mt-5'>
            <div className='row'>
                <div className='col'>
                    <img src='media\logo.svg' width={150} alt='logo'></img>
                    <br></br>
                    <p className='text-muted mt-2'>C 2010 - 2024, Not Zerodha Broking Ltd.
hoteAll rights reserved.</p>
                </div>
                <div className='col'>
                    <a className='mx-3' style={{textDecoration:'none ',color:'black'}}>company</a>   <br></br><br></br>      
                    <a className='mx-3' style={{textDecoration:'none ',color:'black'}}>About </a>    <br></br><br></br>   
                    <a className='mx-3' style={{textDecoration:'none ',color:'black'}}>Products</a> <br></br><br></br>
                    <a className='mx-3' style={{textDecoration:'none ',color:'black'}}>Referral programme</a>   <br></br><br></br>
                    <a className='mx-3' style={{textDecoration:'none ',color:'black'}}>Careers</a>   <br></br><br></br>
                    <a className='mx-3' style={{textDecoration:'none ',color:'black'}}>Zerodha cares (CSR)</a>  <br></br><br></br>             
                    <a className='mx-3' style={{textDecoration:'none ',color:'black'}}>Zerodha.tech</a>         <br></br><br></br>     
                    <a className='mx-3' style={{textDecoration:'none ',color:'black'}}>Press & media</a>       <br></br><br></br>        
                </div>
                <div className='col'>
                    <p>Support</p>
                    <p>Contact</p>
                    <p>Support portal</p>
                    <p>Z-Connect blog</p>
                    <p>List of charges</p>
                    <p>Downloads & resources</p>
                </div>
                <div className='col'>
                    <p>Account</p>
                    <p>Open an account</p>
                    <p>Fund transfer</p>
                    <p>60 day challenge</p>
                
                </div>
            </div>
            <div className='mt-5 text-small text-muted'>
           <p > Zerodha Broking Ltd .: Member of NSE & BSE - SEBI Registration no .: INZ000031633 CDSL: Depository services through Zerodha Securities Pvt. Ltd. - SEBI Registration no .: IN-DP-100.nar a-mmodity
Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025 - SEBI Registration no .: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Ce'
School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP rel=
ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

<p>Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number,
Communication, Speedy redressal of the grievances</p>

Investments in securities market are subject to market risks; read all the related documents carefully before investing.

"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directl
the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered interi
you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a ch
number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank accou
tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.
        </div>
        </div>
        </footer>
    );
}

export default Footer;