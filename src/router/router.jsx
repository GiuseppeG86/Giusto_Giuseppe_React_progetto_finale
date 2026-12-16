import { createBrowserRouter } from "react-router";
import routes from "./routes";
import Layout from "../components/Layout";
import Home from "../views/Home";
import { getAllGames, getSearchedGames, getAllGenres, getGenre } from "./LOADER.JS";
import Search from "../views/Search";
import Genre from "../components/Genre";
import LayoutAuth from "../components/LayoutAuth";
import Register from "../views/Auth/Register";
import Login from "../views/Auth/Login";
import Profile from "../views/Auth/Profile";

const router = createBrowserRouter([
    {   path: routes.home,
        Component: Layout,
        loader: getAllGenres,
        children: [
            {
                path: routes.home,
                Component: Home,
                loader: getAllGames
            },
            {
                path: routes.search,
                Component: Search,
                loader: getSearchedGames
            },
            {
                path: routes.genre,
                Component: Genre,
                loader: getGenre
            }
        ]
    },
    {
        path: '/auth',
        Component: LayoutAuth,
        children: [
            {
                path: routes.register,
                Component: Register
            },
            {
                path: routes.login,
                Component: Login
            },
            {
                path: routes.profile,
                Component: Profile,
            }
        ]
    }
])

export default router