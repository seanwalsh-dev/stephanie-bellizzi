import { Outlet } from 'react-router'
import Header from './Header/Header'
import Footer from './Header/Footer'

export default function Layout(){
  return(
    <>
      <Header />
        <main>
          <Outlet />
        </main>
      <Footer />
    </>
  )
}