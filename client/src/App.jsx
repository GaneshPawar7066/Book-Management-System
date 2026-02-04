import {BrowserRouter, Route, Routes} from 'react-router-dom'

import './App.css';


import Home from './Components/Home'
import Addbook from './Components/AddBook'

function App() {


  return (
    <>    
    {/* <FormHandling/> */}
     <BrowserRouter>
          <Routes>
           <Route path='/' element={<Home/>}/>
           <Route path='/addbook' element={<Addbook/>}/>
          </Routes>
     </BrowserRouter>
    </>
  )
}

export default App


