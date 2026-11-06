import Navbar from "./NavbarB";
import Footer from "./Footer";
import Sidebar from "./Sidebar"
// import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <Navbar />
      <Sidebar></Sidebar>
      {/* <Outlet/> */}
      {/* <Footer /> */}
    </>
  );
}

export default MainLayout;