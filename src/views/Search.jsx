import { useLoaderData, useParams } from "react-router"
import List from "../components/List";
import Card from "../components/Card";

function Search () {

    const data = useLoaderData();
    const games = data.results;
    const {slug} = useParams();
    

    return (
        <>
        <div className="text-center my-5 text-5xl">
            <h1 className="font-electro">Searched games: {slug}</h1>
        </div>
        <List>
            {games.map((game) => {
                return (
                    <Card game={game} key={game.id}/>
                )
            })}
        </List>
        </>
    )
}

export default Search