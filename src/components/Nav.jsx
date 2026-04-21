import { Link } from "react-router-dom";
import user from '../assets/user.png'
const Nav = () => {
    return (
        <>
            <div className="w-11/12 mx-auto p-5 flex justify-between items-center">
                <div></div>
                <div className="nav space-x-5">
                    <Link to='/home'>Home</Link>
                    <Link to='/about'>About</Link>
                    <Link to='/career'>Career</Link>
                </div>
                <div className="flex gap-3 items-center">
                    <img src={user} alt="User" />
                    <button>Login</button>
                </div>
            </div>
        </>
    )
}

export default Nav;