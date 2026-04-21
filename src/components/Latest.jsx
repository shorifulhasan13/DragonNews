import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";

const Latest = () => {
    console.log(Marquee);
    return (
        <>
            <div className="flex bg-base-300 p-2">
                <p className="bg-[#D72050] text-base-100 px-2">latest news</p>
                <Marquee.default pauseonhover={true} speed={50} className="ml-4">
                    <Link to='/news'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, provident!</Link>
                    <Link to='/news'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequatur, quaerat.</Link>
                    <Link to='/news'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, provident!</Link>
                    <Link to='/news'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequatur, quaerat.</Link>

                </Marquee.default>


            </div>
        </>
    )
}

export default Latest;