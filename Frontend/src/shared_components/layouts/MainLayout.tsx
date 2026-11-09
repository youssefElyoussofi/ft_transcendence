// import Navbar from "./NavbarB";
// import Footer from "./Footer";
// import Sidebar from "./Sidebar"
// import Signin from "../../pages/auth/sign_in"
// import Board from "../../pages/staff/BoardPage"
// import Slots from "../../pages/staff/SlotsPage";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      {/* <Navbar /> */}
      {/* <Sidebar></Sidebar> */}
      {/* <Board></Board> */}
      <Outlet/>
      {/* <Footer /> */}
    </>
  );
}

export default MainLayout;