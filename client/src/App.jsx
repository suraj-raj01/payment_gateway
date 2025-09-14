import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home';
import Layout from './Layout';
import CartItems from './pages/CartItems';
import CheckoutForm from './pages/CheckOutForm';
import Success from './pages/Success';
import Cancel from './pages/Cancel';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path='home' element={<Home/>}/>
          <Route path='cartitems' element={<CartItems/>}/>
          <Route path='checkout' element={<CheckoutForm/>}/>
          <Route path='success' element={<Success/>}/>
          <Route path='cancel' element={<Cancel/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App