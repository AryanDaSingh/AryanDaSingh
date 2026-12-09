'use cache'
function GridCard({letter = "", status = "empty"}) {
    let cardBg = "";
    switch (status) {
        case "wrong":
            cardBg = "bg-gray-300";
            break;
        case "miss":
            cardBg = "bg-yellow-300"
            break;
        case "hit":
            cardBg = "bg-green-300"
            break;
    }

    return(
        <div className={`flex justify-center items-center w-20 h-20 outline-2 text-3xl ${cardBg}`}>
            <p>{letter}</p>
        </div>
    );
}

export default async function Grid() {
    return(
        <div className="flex flex-col gap-4 items-center">
            <div className="flex flex-row gap-4">
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
            </div>
            <div className="flex flex-row gap-4">
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
            </div>
            <div className="flex flex-row gap-4">
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
            </div>
            <div className="flex flex-row gap-4">
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
            </div>
            <div className="flex flex-row gap-4">
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
                <GridCard />
            </div>
        </div>
    );
}