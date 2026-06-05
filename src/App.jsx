import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <head>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    </head>
    <body>
      <header>
        <div id="h1">
            <div className="h11" id='h111'>
              <p>Private Clients</p>
            </div>
            <div className="h11">
              <p>Business</p>
            </div>
            <div className="h11" id='h113'>
              <div className="logo">
                <i class="fa-solid fa-basket-shopping"></i>
              </div>
              <div className="textheader">
                <p>E-shop</p>
              </div>
              </div>
        </div>
        <div id="h2">
            <div className="h21"></div>
            <div className="h21"></div>
            <div className="h21"></div>
            <div className="h21"></div>
            <div className="h22"></div>
        </div>
      </header>
      
        
      </body>
    </>
  )
}

export default App
