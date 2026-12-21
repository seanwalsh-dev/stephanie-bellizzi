import { BrowserRouter } from 'react-router'
import './App.css'
import Header from './Components/Header/Header'
import Footer from './Components/Footer/Footer'
import Home from "./Pages/Home/Home"



export default function App() {
  return (
    <BrowserRouter>
    <Header />
    <Home />
    <Footer />
    </BrowserRouter>
  );
}