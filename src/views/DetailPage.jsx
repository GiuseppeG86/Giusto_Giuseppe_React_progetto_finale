import { useLoaderData, useNavigate } from "react-router"
import DetailHeader from "../components/DetailHeader";

function DetailPage () {

    const gameData = useLoaderData();
    const navigate = useNavigate();
    return (
        <>
        <div>
            <DetailHeader gameData={gameData}/>
        </div>
        </>
    )
}

export default DetailPage