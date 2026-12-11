import Card from "./Card";

export default function List ({children}) {

    return (
        <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8 px-5 justify-items-center">
            {children}
        </div>
        </>
    )
}

List.Card = Card;