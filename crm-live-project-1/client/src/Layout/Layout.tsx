// components/layout/Layout.tsx

//small change for scroll for ticket

import { Outlet } from 'react-router-dom';
import Header from '../components/Common/header';
import Sidebar from '../components/Common/Sidebar';
import { ToastContainer } from 'react-toastify';

function Layout() {
  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-hidden">
          <div className="h-full bg-[#f5f5f8]">
            <Outlet />
          </div>
        </main>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default Layout;
