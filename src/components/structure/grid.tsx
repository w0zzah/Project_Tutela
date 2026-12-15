const head = "text-4xl ";
const head2 = "";

export default function BasicGrid() {
    return (
        <div className={"p-5 gap-10 grid grid-cols-1 md:grid-cols-3"}>
            <div className={"bg-white p-6"}>
                <h1 className={`${head} text-4xl font-bold`}>Free Assesment</h1>
                <h2 className={`text-2xl text-gray-800`}>Find out where you stand in about ten minutes.</h2>
                <h1 className={`text-2xl font-bold`}>$0</h1>
                <ul className={"list-disc pl-5"}>
                    <li>20 plain questions</li>
                    <li>Nasic</li>
                </ul>
            </div>
            <div className={"bg-white p-6"}>
                <h1 className={`${head} text-4xl font-bold`}>Medium Assesment</h1>
                <h2 className={`text-2xl text-gray-800`}>Find out where you stand in about ten minutes.</h2>
                <h1 className={`text-2xl font-bold`}>$0</h1>
                <ul className={"list-disc pl-5"}>
                    <li>20 plain questions</li>
                    <li>Nasic</li>
                </ul>            </div>
            <div className={"bg-white p-6"}>
                <h1 className={`${head} text-4xl font-bold`}>Expensive Assesment</h1>
                <h2 className={`text-2xl text-gray-800`}>Find out where you stand in about ten minutes.</h2>
                <h1 className={`text-2xl font-bold`}>$0</h1>
                <ul className={"list-disc pl-5"}>
                    <li>20 plain questions</li>
                    <li>Nasic</li>
                </ul>            </div>
        </div>
    )
}