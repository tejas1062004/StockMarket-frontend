import React  from "react";

 function Hero(){
    return( 
      <section className=" container-fluid" id="supportHero">
      <div className="p-5  " id="supportWrapping">
       <h4>Support Portal</h4>
       <a href="">Track Ticket</a>
      </div>

      <div className="row p-5 m-3" >
        <div className="col-6 p-5" >
          <h1 className="fs-3">Search for an answer or browse help topicsto create a ticket </h1>
          <input placeholder="Eg: how do i activate F&O, why is my order getting rejected .."/>
          <a href="">Track segment activation</a> 
          <a href="">Track account opening</a>
          <a href="">Intraday  margins</a>
          <a href="">Kite user </a>
        </div>
        <div className="col-6 p-5 " >
           <h1>Featured</h1>
           <a href="">1. Current Takeovers and Delisting - January 2024</a>
           <a>2 Latest Intraday leverages - MIS & coasghotek</a>
        </div>
       
      </div>

       
      </section>
       
    );
 }

 export default Hero ;
 