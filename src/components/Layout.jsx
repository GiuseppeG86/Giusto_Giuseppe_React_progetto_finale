import { Outlet, useLoaderData } from "react-router"
import Navbar from "./Navbar"
import Footer from "./Footer"
import Sidebar from "./Sidebar"

function Layout () {

    const data = useLoaderData();
    const genres = data.results;

    return (
    <>
    <Navbar />
    <div className="grid grid-cols-10">
        <Sidebar genres={genres}/>
        <div className="col-span-9">
                <Outlet/>
        </div>
    </div>

    <Footer />
    </>
    )
}

export default Layout