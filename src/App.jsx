import { BrowserRouter,Routes, Route } from "react-router-dom";
import Main from "./pages/page1"
// import busines from "./pages/busines"
function App() {
  return(
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Main />} />
          {/* <Route path="/" element={<busines />} /> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
