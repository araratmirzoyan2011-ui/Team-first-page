import { useState } from 'react'
import './App.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


import {obj,slidesData} from "./text.js"
function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    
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
                  <i class="fa-solid fa-basket-shopping"></i>
                </div>
                <div className="textheader">
                  <p>E-shop</p>
                </div>
                </div> 
              </div>
            <div id="mas2h">
              <div className="h21" id='h2222'>
                <i class="fa-solid fa-magnifying-glass"></i>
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
                <i class="fa-solid fa-circle-user"></i>
                <p>Personal account</p>
              </div>
            </div>
        </div>
        <div id="h2">
          <div id="mas2i1">
            <div class="imglogo"></div>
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
            <i class="fa-regular fa-envelope"></i>
            <p>Payments</p>
          </div>
        </div>
      </header>
      <div id="main">
      
        {/* <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            style={{ width: "100%", height: "500px" }}
          >
            {slidesData.map((slide, index) => (
              <SwiperSlide key={index}>
                
                <div style={{ display: 'flex', width: '100%', height: '100%',backgroundColor: slide.url, justifyContent:"center"}}>
                  
                  <div style={{
                    flex: 1, 
                    color: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    paddingLeft: '10%',
                    paddingRight: '5%'
                  }}>
                    <h1 style={{ fontSize: "3.5rem", fontWeight: "bold", margin: "0 0 10px 0", color: '#e5534c' }}>
                      {slide.title} 
                    </h1>
                    <p style={{ fontSize: "1.8rem", fontWeight: "300", margin: "0 0 30px 0", opacity: 0.9 }}>
                      {slide.description}
                    </p>
                    <button style={{
                      padding: "12px 40px",
                      fontSize: "1rem",
                      color: "white",
                      backgroundColor: "#e5534c",
                      border: "none",
                      borderRadius: "25px",
                    }}>
                      {slide.buttonText}
                    </button>
                  </div>
                  <div style={{
                    width:"400px",
                    height:"400px",
                    flex: 1, 
                    backgroundImage: `url(${slide.bgImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}>
                  </div>

                </div>

              </SwiperSlide>
            ))}
  </Swiper> */}
  <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={0}
      slidesPerView={1}
      navigation={true}
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      style={{ width: "100%", height: "500px" }}
    >
      {slidesData.map((slide, index) => (
        <SwiperSlide key={index}>
          
          {/* 1. Եթե ինդեքսը 1 կամ 4 է */}
          {[1, 4].includes(index) ? (
            <div
              style={{
                display: "flex",
                width: "100%",
                height: "100%",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url(${slide.bgImage})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
              />
            </div>
          ) : [10].includes(index) ? (
            /* 2. Եթե ինդեքսը 10 է */
            <div
              style={{
                display: "flex",
                width: "100%",
                height: "100%",
                justifyContent: "center",
                backgroundColor: "#02273a"
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url(${slide.bgImage})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
              />
            </div>
          ) : [0].includes(index) ? (
            /* 3. ՀԵՆՑ ՔՈ ՈՒԶԱԾ 0 ԻՆԴԵՔՍԻ ԿՈԴԸ */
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
                  color: "#333", 
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  paddingLeft: "10%",
                  paddingRight: "5%",
                  boxSizing: "border-box",
                  color:"white"
                }}
              >
                <h1  className='sliderh1'>{slide.description}</h1>
                <button className='sliderbutton1'>More</button>
              </div>

              <div
                style={{
                  width: "50%",
                  height: "100%",
                  backgroundImage: `url(${slide.bgImage})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center"
                }}
              />
            </div>
          ) :[6].includes(index) ? (
            /* 3. ՀԵՆՑ ՔՈ ՈՒԶԱԾ 0 ԻՆԴԵՔՍԻ ԿՈԴԸ */
            <div
              style={{
                display: "flex",
                width: "100%",
                height: "100%",
                backgroundColor: "#f4f0e6",
                alignItems: "center",
                
              }}
            >
              <div
                style={{
                  width: "50%",
                  color: "#333", 
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  paddingLeft: "10%",
                  paddingRight: "5%",
                  boxSizing: "border-box",
                  color:"white"
                }}
              >
                <h1  className='sliderh11'>{slide.description}</h1>
                <button className='sliderbutton2'>More</button>
              </div>

              <div
                style={{
                  width: "50%",
                  height: "100%",
                  backgroundImage: `url(${slide.bgImage})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center"
                }}
              />
            </div>
          ) :[7].includes(index) ? (
            /* 3. ՀԵՆՑ ՔՈ ՈՒԶԱԾ 0 ԻՆԴԵՔՍԻ ԿՈԴԸ */
            <div
              style={{
                display: "flex",
                width: "100%",
                height: "100%",
                backgroundColor: "#143d49",
                // background:url("https://media.istockphoto.com/id/1483338059/vector/blue-abstract-wawe-in-realistic-style-polygonal-background-rectangular-textured-design.jpg?s=612x612&w=is&k=20&c=YCUz0f8apsQNmEgTmYtJme2CYVQShDF1IcgfY6uWwF0="),
                alignItems: "center",
                position: "relative",
    overflow: "hidden",
              }}
            >
              <svg 
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%", // Ծածկում է ամբողջ բարձրությունը
      zIndex: 1,      // Մնում է տեքստի ու նկարի հետևում
      pointerEvents: "none"
    }}
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 1440 800" /* Փոխվել է viewBox-ը ավելի բարձր հարթության համար */
    preserveAspectRatio="none"
  >
    {/* Շերտ 1 (Ամենահետևի ալիքը՝ մի փոքր ավելի բաց երանգ) */}
    <path 
      fill="#174450" 
      d="M0,350 C360,250 720,450 1080,320 C1260,260 1380,300 1440,320 L1440,800 L0,800 Z"
    ></path>
    
    {/* Շերտ 2 (Մեջտեղի ալիքը՝ նուրբ անցումով) */}
    <path 
      fill="#143d49" 
      d="M0,420 C400,320 680,500 1020,380 C1200,320 1350,380 1440,400 L1440,800 L0,800 Z"
    ></path>

    {/* Շերտ 3 (Ամենաառջևի մուգ շերտը, որը ձևավորում է ներքևի հարթ մասը) */}
    <path 
      fill="#113843" 
      d="M0,500 C300,420 750,560 1100,460 C1250,420 1370,470 1440,490 L1440,800 L0,800 Z"
    ></path>
  </svg>
              <div
                style={{
                  width: "50%",
                  color: "#333", 
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  paddingLeft: "10%",
                  paddingRight: "5%",
                  boxSizing: "border-box",
                  color:"white",
      zIndex: 10,
                }}
              >
                <h1 className='sliderh1'>{slide.title}</h1>
                <p className='sliderp1'>{slide.description}</p>
                <button className='sliderbutton2'>More</button>
              </div>
                  
              <div
                style={{
                  width: "50%",
                  height: "100%",
                  backgroundImage: `url(${slide.bgImage})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
      zIndex: 10,
                }}
              />
            </div>
          ) : [8].includes(index) ? (
            <div
              style={{
                display: "flex",
                width: "100%",
                height: "100%",
                background: "radial-gradient(circle at 60% 20%, #eaa2cc 0%, #ffffff 74%)",
                alignItems: "center"
              }}
            >
              <div
                style={{
                  width: "50%",
                  color: "#333",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  paddingLeft: "10%",
                  paddingRight: "5%",
                  boxSizing: "border-box"
                }}
              >
                <h1 className='sliderh1'>{slide.title}</h1>
                <p className='sliderp1'>{slide.description}</p>
                <button className='sliderbutton2'>More</button>
              </div>

              <div
                style={{
                  width: "50%",
                  height: "100%",
                  backgroundImage: `url(${slide.bgImage})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center"
                }}
              />
            </div>
          ) : [9].includes(index) ? (
            <div
  style={{
    display: "flex",
    flexDirection: "row-reverse", /* Ավելացրինք սա, որպեսզի տեղերով փոխվեն */
    width: "100%",
    height: "100%",
    backgroundColor:"#02273a",
    alignItems: "center"
  }}
>
  {/* Սա տեքստի div-ն է, որն այժմ կլինի աջից */}
   <div
                style={{
                  width: "50%",
                  color: "#333", 
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  paddingLeft: "10%",
                  paddingRight: "5%",
                  boxSizing: "border-box",
                  color:"white"
                }}
              >
                <h1  className='sliderh1'>{slide.description}</h1>
                <button className='sliderbutton1'>More</button>
              </div>

              <div
                style={{
                  width: "50%",
                  height: "100%",
                  backgroundImage: `url(${slide.bgImage})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center"
                }}
              />
            </div>
          ) : (
            /* 4. Մնացած բոլոր այլ ինդեքսների համար (else) */
            <div
              style={{
                display: "flex",
                width: "100%",
                height: "100%",
                backgroundColor: "#f4f0e6",
                alignItems: "center"
              }}
            >
              <div
                style={{
                  width: "50%",
                  color: "#333",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  paddingLeft: "10%",
                  paddingRight: "5%",
                  boxSizing: "border-box"
                }}
              >
                <h1 className='sliderh1'>{slide.title}</h1>
                <p className='sliderp1'>{slide.description}</p>
                <button className='sliderbutton2'>More</button>
              </div>

              <div
                style={{
                  width: "50%",
                  height: "100%",
                  backgroundImage: `url(${slide.bgImage})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center"
                }}
              />
            </div>
          )}

        </SwiperSlide>
      ))}
    </Swiper>
  


      </div>
      <div id="mas2">
        <div id="mas2i1i1" className='mas2div'>
          <div className="div211">
            <h1>Mobile</h1>
            <div className="slaq">
              <p >Read more</p>
              <i class="fa-solid fa-arrow-right"></i>
            </div>
            
          </div>
          <div className="2div2" id='mas2inkar1'></div>
        </div>
        <div id="mas2i2i1" className='mas2div'>
          <div className="div211">
            <h1>Fixed</h1>
            <div className="slaq">
              <p >Read more</p>
              <i class="fa-solid fa-arrow-right"></i>
            </div>
          </div>
          <div className="2div2" id='mas2inkar2'></div>
        </div>
        <div id="mas2i3i1" className='mas2div'>
          <div className="div211">
            <h1>Applications</h1>
            <div className="slaq">
              <p >Internet and TV</p>
              <i class="fa-solid fa-arrow-right"></i>
            </div>
          </div>
          <div className="2div2" id='mas2inkar3'></div>
        </div>
        <div id="mas2i4i1" className='mas2div'>
          <div className="div211">
            <h1>Internet and TV</h1>
            <div className="slaq">
              <p >Read more</p>
              <i class="fa-solid fa-arrow-right"></i>
            </div>
          </div>
          <div className="2div2" id='mas2inkar4'></div>
        </div>
      </div>
      <div id="mas3">
        <h1 id='mas3h'>Become Team subscriber</h1>
        <p className='mas3p'>Join us with your number and use all advantages of Team.</p>
        <div className="button">
          <p className='mas3p'>Join</p>
        </div>
      </div>
      
        <div id="vernagir">
          <h1>Newsfeed</h1>
        </div>
        <div id="mas4" style={{ width: '100%', padding: '0 20px', boxSizing: 'border-box' }}>
        
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          slidesPerGroup={3}
          navigation={true}
          pagination={{ clickable: true }}
          style={{ width: "100%", paddingBottom: "40px" }}
        >
          {obj.map((el, i) => (
            <SwiperSlide key={i} style={{ display: 'flex', justifyContent: 'center' }}>
              
              {i <= 17 ? (
                <div style={{ width: '90%', height: '500px', display: 'flex', flexDirection: 'column', border: '1px solid gray', backgroundColor: 'whitesmoke', borderRadius: '20px', overflow: 'hidden' }}>
                  <img 
                    src={el.src} 
                    style={{ width: '100%', height: '300px', borderTopRightRadius: "20px", borderTopLeftRadius: "20px", objectFit: 'cover' }} 
                    alt="" 
                  />
                  <div style={{ padding: '0 15px' }}>
                    <p style={{ color: 'gray', marginTop: "10px" }}>{el.date}</p>
                    <p style={{ fontSize: '24px', marginTop: "20px" }}>{el.text}</p>
                  </div>
                </div>
              ) : (
                <div style={{ width: '90%', height: '500px', display: 'flex', flexDirection: 'column', border: '1px solid gray', backgroundColor: 'whitesmoke', borderRadius: '20px', padding: '15px', boxSizing: 'border-box' }}>
                  <p style={{ fontSize: '18px', padding: "10px 0", color: 'gray' }}>{el.date}</p>
                  <p style={{ fontSize: "24px", color: "black", padding: "10px 0", fontWeight: 'bold' }}>{el.title}</p>
                  <p style={{ fontSize: '18px', padding: "10px 0" }}>{el.text}</p>
                </div>
              )}

            </SwiperSlide>
          ))}
        </Swiper>

      </div>
          <div id="gic">
            <div className="gic"></div>
            <a href="" id='gcayinteqst'>See more</a>
          </div>
      <div id="mas5">
        <div id="mas5i1">
            <h1 id='mas5h'>My Team application</h1>
            <p className='mas5p'>Download My Team for iOS and Android</p>
            <p className='mas5p'>Make payments, get bonuses, shake and make use of other advantages.</p>
            <div className="mas5inkarner">
                <img src="https://www.telecomarmenia.am/img/redesign/qr.svg" alt=""  id='mas5img'/>
                <div className="mas5inkarner2">
                  <img src="https://www.telecomarmenia.am/img/redesign/app_store.png" alt="" />
                  <img src="https://www.telecomarmenia.am/img/redesign/google_play.png" alt="" id='l'/>
                </div>
            </div>
        </div>
        <div id="mas5i2">
            <div id='mas5i2img'></div>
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
                  <img src="https://www.telecomarmenia.am/img/redesign/app_store.png" alt="" />
                  <img src="https://www.telecomarmenia.am/img/redesign/google_play.png" alt="" id='l'/>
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

export default App
