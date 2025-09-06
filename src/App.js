
import './App.css'
import{Routes,Route} from 'react-router-dom'
import Signup from './assets/signup'
import Login from './assets/loginpage'
import ForgotPassword from './assets/ForgotPassword';
import FrontPage from './assets/FrontPage';
import BookingPage from './assets/Booking';
import AboutPage from './assets/Aboutus';
import FaqPage from './assets/FaqPage';



function App() {
  return (
   <>
   <Routes>
    <Route path="/" element={<FrontPage/>}/>
    <Route path="/signup" element={<Signup/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/booking" element={<BookingPage />} />
    <Route path="/About" element={<AboutPage />} />
    <Route path="/FAQ" element={<FaqPage />} />
   </Routes>
   </>
  );
}

export default App;
