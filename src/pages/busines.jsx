
import { useState,useEffect } from 'react'
import './bisunese.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { collection, getDocs, addDoc} from 'firebase/firestore';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { db } from "../firebase.js";
import { border } from '../text.jsx';
function Busines(){
    const [count, setCount] = useState(0)
    const [slides2, setSlides] = useState([]);
    useEffect(() => {
    const fetchSlides = async () => {
      const snapshot = await getDocs(collection(db, "slides2"));

      const slidesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setSlides(slidesData);
    };

    fetchSlides();
  }, []);
    return(
       <> <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    
      <header>
        <div id="h1">
            <div id="mas1h">
              <div className="h11" id='h111'>
                <p>Private Clients</p>
              </div>
              <div className="h11">
                <p>Business</p>
              </div>
              <div className="h11" id=''>
                <div className="logo">
                  <i className="fa-solid fa-basket-shopping"></i>
                </div>
                <div className="textheader">
                  <p>E-shop</p>
                </div>
                </div> 
              </div>
            <div id="mas2h">
              <div className="h21" id='h2222'>
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
              <div className="h21">
                <p>Հայ</p>
              </div>
              <div className="h21">
                <p>Рус</p>
              </div>
              <div className="h21">
                <p>Eng</p>
              </div>
              <div className="h21" id='h222' >
                <i className="fa-solid fa-circle-user"></i>
                <p>Personal account</p>
              </div>
            </div>
        </div>
        <div id="h2">
          <div id="mas2i1">
            <div  className="imglogo"></div>
            <div className="h22">
              <p>Tariffs</p>
            </div>
            <div className="h22">
              <p>Internet</p>
            </div>
            <div className="h22">
              <p>Services</p>
            </div>
            <div className="h22">
              <p>Roaming</p>
            </div>
            <div className="h22">
              <p>Online shop</p>
            </div>
            <div className="h22">
              <p>Offers</p>
            </div>
            <div className="h22">
              <p>Help</p>
            </div>
          </div>
          <div id="mas2i2">
            <i className="fa-regular fa-envelope"></i>
            <p>Payments</p>
          </div>
        </div>
      </header>
      <div id="main">
  <Swiper
    modules={[Navigation, Pagination, Autoplay]}
    spaceBetween={0}
    slidesPerView={1}
    navigation={true}
    pagination={{ clickable: true }}
    autoplay={{ delay: 4000, disableOnInteraction: false }}
    style={{ width: "100%", height: "500px" }}
  >
    {slides2.map((slide, index) => (
      <SwiperSlide key={index}>
        {index === 1 ? (
          <div
            style={{
              display: "flex",
              width: "100%",
              height: "100%",
              backgroundColor: "#02273a",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "50%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                paddingLeft: "10%",
                paddingRight: "5%",
                boxSizing: "border-box",
                color: "white",
              }}
            >
              <h1 className="sliderh1">{slide.title}</h1>
              <p className="sliderp1">{slide.text}</p>
              <button className="sliderbutton1">slide.title</button>
            </div>

            <div
                style={{
                  width: "50%",
                  height: "100%",
                  backgroundImage: `url(${slide.imgsrc})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center"
                }}
              />
            </div>
        ) : (
          <div
            style={{
              display: "flex",
              width: "100%",
              height: "100%",
              backgroundColor: "#02273a",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "50%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                paddingLeft: "10%",
                paddingRight: "5%",
                boxSizing: "border-box",
                color: "white",
              }}
            >
              <h1 className="sliderh1">{slide.title}</h1>

              <ul>
                <li className="sliderp1">{slide.text1}</li>
                <li className="sliderp1">{slide.text2}</li>
                <li className="sliderp1">{slide.text3}</li>
              </ul>

              <button className="sliderbutton1">Read More</button>
            </div>

            <div
                style={{
                  width: "50%",
                  height: "100%",
                  backgroundImage: `url(${slide.imgsrc})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
              />
            </div>

        )}
      </SwiperSlide>
    ))}
  </Swiper>
</div>
<h1 style={{marginLeft:"10%",marginTop:"100px"}}>Mobile Tariffs</h1>
<div id="mas3">
  <div style={{width:"300px",height:"100%",color:"white",backgroundColor:"#383e44",display:"flex",flexDirection:"column",justifyContent:"space-around",alignItems:"center",marginLeft:"10px",borderRadius:"6px"}}>
        <div style={{width:"100%",height:"100px", color:"white",display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"
        }}>
          <h1 style={{paddingTop:"10px"}}>SMART BUSINES</h1>
          <h1 style={{marginTop:"20px"}}>Create Your Tariff</h1>
        </div>
        <button style={{width:"60%", height:"50px",backgroundColor:"red",color:"white",border:"1px,solid,red",borderRadius:"30px",marginTop:"20px"}}>
          Join
        </button>
      </div>
    {border(3700,"40GB",1500,60,1500)}
   { border(5200,"Unlimited",3500,110,3500)}
    {border(8200,"Unlimited",6000,110,6000)}
  </div>
  <div id="gic">
    <div className="gic"></div>
        <a href="" id='gcayinteqst'>See more</a>
  </div>
      <div id="mas2">
        <div id="mas2i1i1" className='mas2div'>
          <div className="div211">
            <h1>Corporate Network</h1>
            <p>Reliable information exchange system</p>
            <div className="slaq">
              <p >Read more</p>
              <i class="fa-solid fa-arrow-right"></i>
            </div>
            
          </div>
          <div className="2div2" id='mas2inkar1'></div>
        </div>
        <div id="mas2i2i1" className='mas2div'>
          <div className="div211">
            <h1>Mobile ID</h1>
            <p>Payments and identification using mobile phone</p>
            <div className="slaq">
              <p >Read more</p>
              <i class="fa-solid fa-arrow-right"></i>
            </div>
          </div>
          <div className="2div2" id='mas2inkar2'></div>
        </div>
        <div id="mas2i3i1" className='mas2div'>
          <div className="div211">
            <h1>M2M solutions</h1>
            <p>Reliable data transfer</p>
            <div className="slaq">
              <p >Read more</p>
              <i class="fa-solid fa-arrow-right"></i>
            </div>
          </div>
          <div className="2div2" id='mas2inkar3'></div>
        </div>
        <div id="mas2i4i1" className='mas2div'>
          <div className="div211">
            <h1>SMS-info</h1>
            <p>Bulk messaging serviceV</p>
            <div className="slaq">
              <p >Read more</p>
              <i class="fa-solid fa-arrow-right"></i>
            </div>
          </div>
          <div className="2div2" id='mas2inkar4'></div>
        </div>
      </div>
      <div id="mas4">
        <h1 style={{fontSize:"60px",marginTop:"60px"}}>Port in Team with your number</h1>
        <p style={{fontSize:"24px",marginTop:"20px"}}>Become Team subscriber, enjoy the advantages of the network by keeping your mobile phone number!</p>
        <div className="inputs">
          <div className="input">
            <label htmlFor="input1">Transition number (enter in the format 0XXYYYYYY)*</label>
            <input type="number" id='input1'/>
          </div>
          <div className="input">
            <label htmlFor="input2">Name Surname*</label>
            <input type="text" id='input2'/>
          </div>
        </div>
        <div className="inputs">
          <div className="input">
            <label htmlFor="input3">Company*</label>
            <input type="text" id='input3'/>
          </div>
          <div className="input">
            <label htmlFor="input4">Contact phone number*</label>
            <input type="number" id='input4 '/>
          </div>
        </div>
        <div id="button">
          <h1>Join</h1>
        </div>
      </div>
      <div id="mas51">
        <h1 style={{marginTop:"20px"}}>VIRTUAL PBX</h1>
        <div id="images">
          <div className="ph">
            <img src="https://www.telecomarmenia.am/img/virtual-icon-1.png" alt="" className='img'/>
            <p>Routing the calls: not a single call to be missed</p>

          </div>
          <div className="ph">
            <img src="https://www.telecomarmenia.am/img/virtual-icon-2.png" alt="" className='img'/>
            <p>Recording the conversations and call statistics</p>
            
          </div>
          <div className="ph">
            <img src="https://www.telecomarmenia.am/img/virtual-icon-3.png" alt="" className='img'/>
            <p>Voice assistant for the customers</p>
          </div>
        </div>
        <div id="button2">
          <h1>Read More</h1>
        </div>
      </div>
      <footer>
        <div id="footer1" className='fot'>
          <div class="imglogo2"></div>
          <div className="logos">
            <i class="fa-brands fa-facebook-f"></i>
            <i class="fa-brands fa-instagram"></i>
            <i class="fa-brands fa-youtube"></i>
          </div>
          <div className="logos">
            <i class="fa-solid fa-phone"></i>
            <p>100</p>
          </div>
          <div className="logos">
            <i class="fa-regular fa-envelope"></i>
            <p>info@telecomarmenia.am</p>
          </div>
          <div className="mas5inkarner4">
                <img src="https://www.telecomarmenia.am/img/redesign/qr.svg" alt=""  id='mas5img'/>
                <div className="mas5inkarner2">
                  <img src="https://www.telecomarmenia.am/img/redesign/app_store.png" alt="" className='imagemas5' />
                  <img src="https://www.telecomarmenia.am/img/redesign/google_play.png" alt="" id='l'className='imagemas5'/>
                </div>
          </div>
        </div>
        <div id="footer2" className='fot'>
          <img src="https://www.telecomarmenia.am/files/icons/1/16511388037707/45x45.png" alt="" className="footernkar" />
          <h1 className='footerh'>About Company</h1>
          <p className="footerp">About us</p>
          <p className="footerp">Connections museum</p>
          <p className="footerp">News</p>
          <p className="footerp">Career in Telecom Armenia</p>
          <p className="footerp">Results and reporting</p>
          <p className="footerp">Corporate Ethics and Compliance</p>
          <p className="footerp">Sustainable Development</p>
          <p className="footerp">To shareholders</p>
        </div>
        <div id="footer3" className='fot'>
          <img src="https://www.telecomarmenia.am/files/icons/1/16511387478667/45x45.png" alt="" className="footernkar" />
          <h1 className='footerh'>Information</h1>
          <p className="footerp">Terms and conditions</p>
          <p className="footerp">Security</p>
          <p className="footerp">E-shop terms</p>
          <p className="footerp">Credit terms</p>
          <p className="footerp">Delivery terms</p>
          <p className="footerp">Sales and service centers</p>
          <p className="footerp">Coverage</p>
          <p className="footerp">Mobile network coverage areas</p>
          <p className="footerp">Team internet available areas</p>
          <p className="footerp">Useful documents</p>
          <p className="footerp">Partners and suppliers</p>
          <p className="footerp">Privacy policy</p>
          <p className="footerp">RA regions’ codes</p>
        </div>
        <div id="footer4" className='fot'>
          <img src="https://www.telecomarmenia.am/files/icons/1/16511387748123/45x45.png" alt="" className="footernkar" />
          <h1 className='footerh'> Team applications</h1>
          <p className="footerp">TeamTV</p>
          <p className="footerp">My Team</p>
          <p className="footerp">TeamPay</p>
          <p className="footerp">Team Energy</p>
        </div>
      </footer>
      <div id="footer">
        <p>© 2026 Telecom Armenia OJSC. All rights reserved. Developed by Team Solutions CJSC.</p>
      </div>
    </>
    
    )   
}
export default Busines
