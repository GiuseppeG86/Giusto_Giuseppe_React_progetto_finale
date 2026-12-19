import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { RiLogoutBoxRLine } from "react-icons/ri";
import { Link, useNavigate } from "react-router";
import routes from "../router/routes";
import { useContext } from "react";
import { UserContext } from "../Context/UserContext";

function Navbar () {
  const [slug, setSlug] = useState();

  function handleChange (e) {
    setSlug(e.target.value);
  }

  const {user, signOut} = useContext(UserContext);
  const navigate = useNavigate();

  async function logout () {
    await navigate('/');
    signOut();
  }
  // console.log(user);
  

    return (
        <>
            <div className="navbar bg-base-100 shadow-xl nav-gray sticky top-0 z-10">
              <div className="flex-1">
                <Link className="btn btn-ghost text-xl font-electro" to={routes.home}>Rehacktor</Link>
              </div>
              <div className="flex gap-2 items-center">
                <input type="text" placeholder="Search" className="input w-24 md:w-auto" onChange={handleChange}/>
                <Link className="btn p-1" to={`search/${slug}`}><CiSearch className="w-8 h-8"/></Link>
                {!user && (
                  <>
                  <Link className="font-electro py-2 px-1" to={routes.register}>Register</Link>
                  <Link className="font-electro py-2 px-1 mr-2" to={routes.login}>Login</Link>                  
                  </>
                )}
                {user && (
                  <>
                  <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button">
                      <div className="mt-1 mx-2 p-1 rounded-md">
                        <button className="btn font-medium bg-blue-300 text-black text-md px-2 py-2 h-auto">{user.user_metadata.username}</button>
                        {/* <img
                          alt="Tailwind CSS Navbar component"
                          src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" /> */}
                      </div>
                    </div>
                    <ul
                      tabIndex={-1}
                      className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                      <li>
                        <Link to={routes.profile}>Profile</Link>
                      </li>
                      <li><a>Settings</a></li>
                    </ul>
                  </div>
                  <div >
                    <button onClick={logout} className="btn h-3/3"><RiLogoutBoxRLine className="size-[30px] text-red-500"/></button>
                  </div>
                  </>
                )}
              </div>
            </div>    
        </>
    )
}

export default Navbar