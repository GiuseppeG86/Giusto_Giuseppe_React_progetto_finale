import routes from "../router/routes"
import { Link } from "react-router"

function Card ({game}) {

    return (
        <>
            <div className="card bg-base-100 mb-4">
              <figure>
                <Link to = {`/detail/${game.id}`}>
                  <img
                    src={game.background_image}
                    alt= {game.name}
                    className="h-[300px] object-cover rounded-lg" />
                </Link>
              </figure>
              <div className="card-body">
                <h2 className="card-title font-electro">{game.name}</h2>
              </div>
            </div>        
        </>
    )
}

export default Card