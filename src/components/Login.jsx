import { FaFacebook, FaGithub, FaGoogle } from "react-icons/fa";

const Login = () => {
    return (
        <>
            <div className="flex flex-col gap-2 mb-5" >
                <button className="flex items-center gap-1.5 btn w-full"><FaGoogle />Login With Google</button>
                <button className="flex items-center gap-1.5 btn w-full"> <FaGithub></FaGithub> Login With Github </button>
            </div>

            <div>
                <button className="flex items-center gap-1.5 btn w-full" type="button"><FaFacebook /> Login With Facebook</button>
                <button className="flex items-center gap-1.5 btn w-full" type="button"><FaFacebook /> Login With Facebook</button>
                <button className="flex items-center gap-1.5 btn w-full" type="button"><FaFacebook /> Login With Facebook</button>
                <button className="flex items-center gap-1.5 btn w-full" type="button"><FaFacebook /> Login With Facebook</button>
            </div >
        </>
    )
}


export default Login; 