import React from 'react' 
import './Cards.css'
import card1 from '../Images/card1.png'
import card2 from '../Images/card2.png'
import card3 from '../Images/card3.png'
import card4 from '../Images/card4.png'
import card5 from '../Images/card5.png'
import card6 from '../Images/card6.png'
export default function Cards() {
  return (
    <div>
        <div className="section2">
            <h1>Why Choose Carlcare for Phone Repair</h1>
        <p>Carlcare provides customers with excellent phone repair services with well-trained team of repair technicians, top quality parts <br /> 5000+ service centers and timely customer care support</p>

        
        <div className="servicecards">
            {/* card 1 */}
            <div className="card">
                <div className="imgdiv">
                    <img src={card1} alt="" />
                </div>
                <div className="h1div">
                    <h1>5000+ Service Centers</h1>
                </div>
                <div className="paradiv">
                    <p>Carlcare has 5000+phone repair service <br /> centers around the globe, ensuring our <br /> customers can reach us</p>
                </div>
            </div>
            {/* card 2 */}
            <div className="card">
                <div className="imgdiv">
                    <img src={card2} alt="" />
                </div>
                <div className="h1div">
                    <h1>Original spare parts</h1>
                </div>
                <div className="paradiv">
                    <p>As the official service provider for Infinix, <br /> TECNO and itel, we use original spare  <br /> parts for phone repair</p>
                </div>
            </div>
            {/* card 3 */}
            <div className="card">
                <div className="imgdiv">
                    <img src={card3} alt="" />
                </div>
                <div className="h1div">
                    <h1>Free In-warranty repair</h1>
                </div>
                <div className="paradiv">
                    <p>We repair Infinix, TECNO and itel for free <br /> if phone is under warranty for non-artificial <br /> damage.</p>
                </div>
            </div>









{/* service card1 line  */}
        </div>

<div className="servicecards">
            {/* card 1 */}
            <div className="card">
                <div className="imgdiv">
                    <img src={card4} alt="" />
                </div>
                <div className="h1div">
                    <h1>Well-trained technicians</h1>
                </div>
                <div className="paradiv">
                    <p>Our technicians, with an in-depth <br /> understanding of mobile repair, will repair <br /> your phone to perfection.  </p>
                </div>
            </div>
            {/* card 2 */}
            <div className="card">
                <div className="imgdiv">
                    <img src={card5} alt="" />
                </div>
                <div className="h1div">
                    <h1>Price transparency</h1>
                </div>
                <div className="paradiv">
                    <p>We keep it fair and transparent for our <br /> prices of the spare parts & mobile phone <br /> accessories.</p>
                </div>
            </div>
            {/* card 3 */}
            <div className="card">
                <div className="imgdiv">
                    <img src={card6} alt="" />
                </div>
                <div className="h1div">
                    <h1>Professional services</h1>
                </div>
                <div className="paradiv">
                    <p>We adhere to the professionalism and <br /> promised timeline so that customers get <br /> gratifying repair services.</p>
                </div>
            </div>









{/* service card1 line  */}
        </div>























        {/* section 2 closing */}
        </div>






















        {/* page div */}
        </div>
  )
}
