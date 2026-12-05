
import Navbar from './../Components/Navbar';

import { Outlet } from 'react-router';
import Footer from './../Components/Footer';
import { useLocation } from 'react-router';

export default function MainLayout() {
    const { pathname } = useLocation();
  const hideFooter = pathname.startsWith("/profile");
  return (
    <>
    
    
       <Navbar />
      <main className="mx-auto w-full max-w-[1600px] px-3 pt-20 lg:px-4">
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
    </>
  )
}


