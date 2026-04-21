import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Leftside from "../components/Leftside";
import Nav from "../components/Nav";
import Rightside from "../components/Rightside";

const Homelayout = () => {
    return (
        <>

            <header>
                <Header></Header>
            </header>
            <nav>
                <Nav></Nav>
            </nav>
            <main className="w-11/12 mx-auto  mt-7 grid grid-cols-12 gap-3">
                <aside className="col-span-3"><Leftside></Leftside></aside>
                <section className="col-span-6"><Outlet></Outlet></section>
                <aside className="col-span-3"><Rightside></Rightside></aside>

            </main>
            <footer></footer>

        </>
    )
}



export default Homelayout;