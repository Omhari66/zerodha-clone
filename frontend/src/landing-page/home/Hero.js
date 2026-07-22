import React from "react";
function Hero() {
    return ( 
        <div className="container p-5 mb-5">
            <div className="row text-center">
            <img src="media/images/homeHero.png" alt="Hero-img" className="mb-5"/>
            <h1  >Invest in everything</h1>
            <p>Online platform to invest in stocks, derivatives, mutual funds, and more</p>
            <button style={{width:"20% ", margin:"0 auto"}} className="fs-5 p-2 btn btn-primary">Signup now</button>

            </div>
        </div>
     );
}

export default Hero;