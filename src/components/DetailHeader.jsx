function DetailHeader ({gameData}) {

    console.log(gameData);
    

    return (
        <>
        <header>
            <h1>{gameData.name}</h1>
        </header>
        </>
    )
}

export default DetailHeader