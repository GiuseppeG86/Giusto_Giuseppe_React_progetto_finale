import { Link } from "react-router"
import routes from "../router/routes";

function Sidebar ({genres}) {

    return (
        <>
        <nav className="sticky top-8 self-start h-screen py-8 ms-3">
            <ul>
                {genres.map((el) => {
                    return (
                        <li className="mb-4" key={el.id}>
                            <Link to={`/genre/${el.slug}`}>{el.name}</Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
        </>
    )
}

export default Sidebar