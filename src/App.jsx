import { Routes, Route } from 'react-router'
import './App.css'
import Layout from './Components/Layout'
import Home from "./Pages/Home/Home"



export default function App() {
  return (
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
  );
}