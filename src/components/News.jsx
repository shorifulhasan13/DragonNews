import { useLoaderData } from "react-router-dom";
import Details from "./Details";

const News = () => {

    const { data } = useLoaderData();

    console.log('the data are here', data);


    return (
        <div>
            <h1>This are news{data.length} </h1>
            {
                data.map(news => <Details key={news.id} news={news}></Details>)
            }
        </div>
    )
}


export default News;