import React from "react";
function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6  p-5 mt-5 ">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={learnMore} style={{ textDecoration: "none" }}>
            Leann more <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
       
      
        <div className="col-6 ">
          <a href="">
          <img src={imageURL} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default RightSection;
