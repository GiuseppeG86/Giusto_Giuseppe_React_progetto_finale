import { useLoaderData } from "react-router";
import List from "../components/List";
import Card from "../components/Card";

function Home () {

    const data = useLoaderData();
    const allGames = data.results;
    // console.log(allGames);
    

    return (
        <>
        <div className="text-center my-5 text-5xl">
            <h1 className="font-electro">Rehaktor</h1>
        </div>
        <List>
            {allGames.map((game) => {
                return (
                    <Card game={game} key={game.id}/>
                )
            })}
        </List>
        </>
    )
}

export default Home