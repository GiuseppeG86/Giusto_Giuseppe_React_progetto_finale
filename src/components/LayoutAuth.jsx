import Navbar from "./Navbar"
import { Outlet } from "react-router"
import Footer from "./Footer"

function LayoutAuth () {

    return (
        <>
        <Navbar />
        <Outlet />
        <Footer />
        </>
    )
}

export default LayoutAuth