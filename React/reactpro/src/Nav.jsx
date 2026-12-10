import {Link} from "react-router-dom"
export default function Nav (){
    return (
        <div>
            <Link to="/Dashboard"> Dashboard </Link>
            <Link to="/" > Home </Link>
        </div>
    )
}