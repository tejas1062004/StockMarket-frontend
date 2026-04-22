import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  AppStore,
      }) {
  return (
    <div className="container border-bottom mb-5">
       <div className="row p-5">
        <div className="col-6 p-5">
            <img src={imageURL}></img>
        </div>
        <div className="col-1"></div>
        <div className="col-5 p-5 mt-5">
            <h1>{productName}</h1>
            <p>{productDescription}</p>
            <div>
            <a href={tryDemo}>Try Demo</a>
            <a href={learnMore} style={{marginLeft:"50px"}}>Learn more</a>
            </div>
            <div>
            <a href={googlePlay}>
               <img src="media\googlePlayBadge.svg"/>
            </a>
            <a href={AppStore}  style={{marginLeft:"50px"}}>
               <img src="media\appstoreBadge.svg"/>
            </a>
            </div>
        </div>
       </div>
    </div>
  );
}

export default LeftSection;
