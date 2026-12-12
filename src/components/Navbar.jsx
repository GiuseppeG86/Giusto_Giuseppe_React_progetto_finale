import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { Link } from "react-router";
import routes from "../router/routes";

function Navbar () {
  const [slug, setSlug] = useState();

  function handleChange (e) {
    setSlug(e.target.value);
  }

    return (
        <>
            <div className="navbar bg-base-100 shadow-xl nav-gray sticky top-0 z-10">
              <div className="flex-1">
                <Link className="btn btn-ghost text-xl font-electro" to={routes.home}>Rehacktor</Link>
              </div>
              <div className="flex gap-2">
                <input type="text" placeholder="Search" className="input w-24 md:w-auto" onChange={handleChange}/>
                <Link className="btn p-1" to={`search/${slug}`}><CiSearch className="w-8 h-8"/></Link>
                <Link className="font-electro py-2 px-1" to={routes.register}>Register</Link>
                <Link className="font-electro py-2 px-1" to={routes.login}>Login</Link>
                <div className="dropdown dropdown-end">
                  <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                    <div className="w-10 rounded-full">
                      <img
                        alt="Tailwind CSS Navbar component"
                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                    </div>
                  </div>
                  <ul
                    tabIndex={-1}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li>
                      <a className="justify-between">
                        Profile
                        <span className="badge">New</span>
                      </a>
                    </li>
                    <li><a>Settings</a></li>
                    <li><a>Logout</a></li>
                  </ul>
                </div>
              </div>
            </div>    
        </>
    )
}

export default Navbar