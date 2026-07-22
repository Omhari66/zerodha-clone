import React from "react";
function Brokerage() {
  return (
    <div className="container p-5">
      <div className="row ">
        <h2 className="fs-2">Charges Explained</h2>
        <div className="col-6 ">
          <h3 className="fs-5">NRI brokerage charges</h3>
          <ul>
            <li>₹100 per order for futures and options.</li>
            <li>
              For a non-PIS account, 0.5% or ₹100 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              For a PIS account, 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              ₹500 + GST as yearly account maintenance charges (AMC) charges.
            </li>
          </ul>
          <h3 className="fs-5">Transaction/Turnover Charges</h3>
          <p style={{ fontSize: "15px" }}>
            Charged by exchanges (NSE, BSE, MCX) on the value of your
            transactions.<br/> BSE has revised transaction charges in XC, XD, XT, Z
            and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD
            groups have been merged into a new group X w.e.f 01.12.2017) <br/> BSE has
            revised transaction charges in SS and ST groups to ₹1,00,000 per
            crore of gross turnover.<br/>  BSE has revised transaction charges for
            group A, B and other non exclusive scrips (non-exclusive scrips from
            group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat
            rate basis w.e.f. December 1, 2022.<br/>  BSE has revised transaction
            charges in M, MT, TS and MS groups to ₹275 per crore of gross
            turnover.
          </p>
        </div>
        <div className="col-6">
            <h3 className="fs-5">GST</h3>
            <p style={{ fontSize: "15px" }}>Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges + transaction charges)

</p>
<h3 className="fs-5">SEBI Charges</h3>
<p style={{ fontSize: "15px" }}>Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</p>
<h3 className="fs-5">DP (Depository participant) charges</h3>
<p style={{ fontSize: "15px" }}>₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.<br/>

Female demat account holders (as first holder) will enjoy a discount of ₹0.25 per transaction on the CDSL fee.<br/>

Debit transactions of mutual funds & bonds get an additional discount of ₹0.25 on the CDSL fee.</p>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
