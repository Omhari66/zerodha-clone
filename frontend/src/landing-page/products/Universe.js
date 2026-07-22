import React from "react";
function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1 className="fs-4 mb-3">The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4 mt-5 ">
          <a href="">
            <img style={{width:"50%"}} src="media\images\smallcaseLogo.png" />
          </a>
          <p>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 mt-5 ">
          <a href="">
            <img  style={{width:"40%"}} src="media\images\streakLogo.png" />
          </a>
          <p className="text-muted text-small">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 mt-5 ">
          <a href="">
            <img style={{width:"50%"}} src="media\images\sensibullLogo.svg" />
          </a>
          <p>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 mt-5">
          <a href="">
            <img style={{width:"50%"}} src="media\images\zerodhaFundhouse.png" />
          </a>
          <p>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 mt-5">
          <a href="">
            <img style={{width:"50%"}} src="media\images\goldenpiLogo.png" />
          </a>
          <p className="text-muted text-small">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 mt-5">
          <a href="">
            <img style={{width:"35%"}} src="media\images\dittoLogo.png" />
          </a>
          <p>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="mt-5">
        <button style={{width:"20% ",margin:"0 auto"}} className="fs-5 p-2 btn btn-primary">Sign up now</button>
        </div>
      </div>
    </div>
  );
}

export default Universe;
