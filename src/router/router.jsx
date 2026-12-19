import { createBrowserRouter } from "react-router";
import routes from "./routes";
import Layout from "../components/Layout";
import Home from "../views/Home";
import { getAllGames, getSearchedGames, getAllGenres, getGenre, getDetail } from "./LOADER.JS";
import Search from "../views/Search";
import Genre from "../components/Genre";
import LayoutAuth from "../components/LayoutAuth";
import Register from "../views/Auth/Register";
import Login from "../views/Auth/Login";
import Profile from "../views/Auth/Profile";
import profileSettings from "../views/Auth/ProfileSettings";
import DetailPage from "../views/DetailPage";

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
            },
            {
                path: routes.detail,
                Component: DetailPage,
                loader: getDetail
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
            },
            {
                path: routes.profile_settings,
                Component: profileSettings,
            }
        ]
    }
])

export default router