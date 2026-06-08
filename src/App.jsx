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
            <div id="img"></div>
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
      
      <div style={{ display: 'flex', width: '100%', height: '100%' }}>
        
        <div style={{
          flex: 1, 
          backgroundColor: '#083f58', 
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
            fontWeight: "bold",
            color: "white",
            backgroundColor: "#e5534c",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer"
          }}>
            {slide.buttonText}
          </button>
        </div>
        <div style={{
          flex: 1, 
          backgroundImage: `url(${slide.bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}>
        </div>

      </div>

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
      {/* <div id="mas4" style={{ display: 'flex' }}>
        {obj.map((el, i) => {
          if (i <= 17) {
            return (
              <div key={i} style={{ width: '400px', height: '500px', display: 'flex', flexDirection: 'column' ,border:"1px solid gray",backgroundColor:"whitesmoke",margin:"10px",borderRadius:"20px"}}>
                <img src={el.src} style={{ width: '100%', height: '300px',borderTopRightRadius:"20px",borderTopLeftRadius:"20px" }} alt="" />
                <p style={{ color: 'gray',marginTop:"10px" }}>{el.date}</p>
                <p style={{ fontSize: '24px',marginTop:"20px" }}>{el.text}</p>
              </div>
            );
          } else {
            return (
              <div key={i} style={{ width: '400px', height: '500px', display: 'flex', flexDirection: 'column' ,border:"1px solid gray",backgroundColor:"whitesmoke",margin:"10px",borderRadius:"20px"}}>
                <p style={{ fontSize: '18px',padding:"10px",color: 'gray'}}>{el.date}</p>
                <p style={{fontSize:"24px ",color:"black",padding:"10px"}}>{el.title}</p>
                <p style={{ fontSize: '18px',padding:"10px" }}>{el.text}</p>
              </div>
            );
          }
        })}
</div> */}
        <div id="vernagir">
          <h1>Newsfeed</h1>
        </div>
        <div id="mas4" style={{ width: '100%', padding: '0 20px', boxSizing: 'border-box' }}>
        
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}        // Քարտերի արանքի հեռավորությունը
          slidesPerView={3}        // Էկրանին ցույց տալ 3 քարտ
          slidesPerGroup={3}       // Թերթել 3-ական
          navigation={true}
          pagination={{ clickable: true }}
          style={{ width: "100%", paddingBottom: "40px" }}
        >
          {obj.map((el, i) => (
            <SwiperSlide key={i} style={{ display: 'flex', justifyContent: 'center' }}>
              
              {i <= 17 ? (
                /* ԱՌԱՋԻՆ ՄԱՍ (if) - width-ը դրված է 100%, որ սկրոլլ չտա */
                <div style={{ width: '100%', height: '500px', display: 'flex', flexDirection: 'column', border: '1px solid gray', backgroundColor: 'whitesmoke', borderRadius: '20px', overflow: 'hidden' }}>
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
                /* ԵՐԿՐՈՐԴ ՄԱՍ (else) - width-ը դրված է 100%, որ սկրոլլ չտա */
                <div style={{ width: '100%', height: '500px', display: 'flex', flexDirection: 'column', border: '1px solid gray', backgroundColor: 'whitesmoke', borderRadius: '20px', padding: '15px', boxSizing: 'border-box' }}>
                  <p style={{ fontSize: '18px', padding: "10px 0", color: 'gray' }}>{el.date}</p>
                  <p style={{ fontSize: "24px", color: "black", padding: "10px 0", fontWeight: 'bold' }}>{el.title}</p>
                  <p style={{ fontSize: '18px', padding: "10px 0" }}>{el.text}</p>
                </div>
              )}

            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </>
  )
}

export default App
