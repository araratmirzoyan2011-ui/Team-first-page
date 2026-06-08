import { useState } from 'react'
import './App.css'
// import SimpleImageSlider from "react-simple-image-slider";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

function App() {
  const [count, setCount] = useState(0)

  const slidesData = [
    {
      title: "Արի՛ Team Place՝ քո արտոնությունների հետևից",
      description: "Բացահայտիր բոլոր հատուկ առաջարկները հենց հիմա:",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17786566223832.png" 
    },
    {
      title: "Ճիշտ պահն է Mac ձեռք բերելու համար",
      description: "Բացահայտիր հատուկ պայմանները Apple-ի պաշտոնական գործընկերոջից:",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17784978911155.jpeg"
    },
    {
      title: "ԿՈՍՄՈ 4` 25% զեղչով",
      description: "Տունը այնտեղ է, որտեղ միասին ենք",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17760603211125.png"
    },
    {
      title: "Լիցքավորի՛ր առցանց",
      description: "Կատարիր վճարումներդ My Team հավելվածի և մեր կայքի միջոցով:",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17714010168919.jpeg" 
    },
    {
      title: "Ծանոթացեք՝ ամենավերջին սերնդի iPhone",
      description: "Նորագույն տեխնոլոգիաներն ու հզոր հնարավորությունները արդեն հասանելի են:",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17788264270257.jpeg"
    },
    {
      title: "Honor 600 Lite",
      description: "Քո հաջողության մեկնարկը",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17788321273365.png"
    },
    { 
      title: "Ռոումինգ, որ գալիս է քեզ հետ",
      description: "Մնա կապի մեջ աշխարհի ցանկացած կետում՝ ամենահարմար պայմաններով:",
      buttonText: "Ավելին", 
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17708821913808.png" 
    },
    {
      title: "Շեյքի՛ր և Շահի՛ր",
      description: "Բազմաթիվ նվերներ",
      buttonText: "Միանալ",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17400318089669.png"
    },
    {
      title: "Ցանկացած սմարթֆոն",
      description: "Ձեռք բերիր լավագույն մոդելները հատուկ առաջարկով:",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/1778588597332.png"
    },
    {
      title: "Խաղից դուրս արագություն",
      description: "Վայելիր գերհզոր ինտերնետի անսահմանափակ հնարավորությունները:",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17551722211701.png" 
    },
    {
      title: "Էլեկտրոնային Ստորագրություն",
      description: "Ակտիվացրու Mobile ID-ն հարմար տարբերակով և կառավարիր փաստաթղթերդ առցանց:",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17574203779594.jpeg"
    },
    {
      title: "ԿՈՍՄՈ",
      description: "Առաջին ամիսն ԱՆՎՃԱՐ` առցանց միանալու դեպքում:",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17775254728686.png"
    },
    {
      title: "Be Free 3500",
      description: "Անսահմանափակ ինտերնետ և անդադար կապ հենց քո հեռախոսում:",
      buttonText: "Ավելին",
      bgImage: "https://www.telecomarmenia.am/images/advanced_slider/2/17494512279093.jpeg"
    }
  ];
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
  style={{ width: "100%", height: "500px" }} // Բարձրությունը տվել ենք 500px՝ քո CSS-ի նման
>
  {slidesData.map((slide, index) => (
    <SwiperSlide key={index}>
      
      {/* ԱՅՍՏԵՂ Է ՍԿՍՎՈՒՄ ՅՈՒՐԱՔԱՆՉՅՈՒՐ ՍԼԱՅԴԻ ՄԱԻՆ ԴԻՎԸ */}
      <div style={{ display: 'flex', width: '100%', height: '100%' }}>
        
        {/* --- 1. ԱՌԱՆՁԻՆ ԴԻՎ ՄԻԱՅՆ ՏԵՔՍՏԵՐԻ ՀԱՄԱՐ (ՁԱԽ ԿՈՂՄ) --- */}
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

        {/* --- 2. ԱՌԱՆՁԻՆ ԴԻՎ ՄԻԱՅՆ ՆԿԱՐԻ ՀԱՄԱՐ (ԱՋ ԿՈՂՄ) --- */}
        <div style={{
          flex: 1, 
          backgroundImage: `url(${slide.bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}>
          {/* Այս դիվի ներսում ոչ մի տեքստ չկա, այն միայն նկարն է ցույց տալիս */}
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
        
    </>
  )
}

export default App
