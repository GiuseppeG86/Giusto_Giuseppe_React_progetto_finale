import { createBrowserRouter } from "react-router";
import routes from "./routes";
import Layout from "../components/Layout";
import Home from "../views/Home";
import { getAllGames, getSearchedGames, getAllGenres, getGenre } from "./LOADER.JS";
import Search from "../views/Search";
import Genre from "../components/Genre";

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
    }
])

export default router