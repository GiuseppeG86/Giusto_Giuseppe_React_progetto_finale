import { useLoaderData, useParams } from "react-router";
import List from "./List";
import Card from "./Card";

function Genre () {

    const data = useLoaderData();
    const genre = data.results;
    const {slug} = useParams();

    return (
        <>
        <div className="text-center my-5 text-5xl">
            <h1 className="font-electro">Searched genre: {slug}</h1>
        </div>
        <List>
            {genre.map((game) => {
                return (
                    <Card game={game} key={game.id}/>
                )
            })}
        </List>
        </>
    )
}

export default Genre