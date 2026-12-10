import { useParams } from "react-router-dom"
export default function Products (){
    const {id} = useParams();
    return (
        <div>
          <h1>  Products list  {id} </h1>
          <p>showing products with id: {id} </p>
            </div>
    )
}