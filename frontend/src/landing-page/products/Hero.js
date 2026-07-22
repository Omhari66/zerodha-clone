import React from "react";
function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="mt-5 text-center p-3">
        <h1>Zerodha Products</h1>
        <h3 className="mt-3  text-muted  fs-4">
          Sleek, modern, and intuitive trading platforms
        </h3>
        <p className="mt-3 mb-5 fs-7">
          Check out our{" "}
          <a href="" style={{ textDecoration: "none" }}>
            {" "}
            investment offerings{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
