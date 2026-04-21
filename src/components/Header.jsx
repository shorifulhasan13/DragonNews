import moment from 'moment';
import logo from '../assets/logo.png'
import Latest from './Latest';

const Header = () => {
    return (
        <>
            <div className='flex flex-col justify-center items-center p-4'>
                <div><img src={logo} alt="Logo" /></div>
                <div><h2 className=''>Journalism without Fear and Favour</h2></div>
                <span className='mt-4'>{
                    moment().format("dddd, MMMM Do YYYY")
                }</span>
                <div className='w-11/12'>
                    <Latest></Latest>
                </div>
            </div>

        </>
    )
}


export default Header;