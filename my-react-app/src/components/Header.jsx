import { Link } from 'react-router-dom';

function Header (){

    const myName = "Sarhan Ali Ansari"

    return <>
    
    <nav className="flex justify-around p-3 bg-blue-300 m-2 rounded-sm items-center">
        <div>
            <h3 className="text-2xl font-mono border-l-2 border-r-2 pl-2 pr-2">Skill On</h3>
        </div> 
        <div className="flex gap-30 text-2sm font-bold">
            <Link to="/home" className="border-b-2 border-transparent hover:border-black active:border-black-700 pb-1 transition-colors duration-200">Home</Link>
            <Link to="/about" className="border-b-2 border-transparent hover:border-black active:border-black-700 pb-1 transition-colors duration-200">About</Link>
            <Link to="/experience" className="border-b-2 border-transparent hover:border-black active:border-black-700 pb-1 transition-colors duration-200">Experience</Link>
        </div>
        <div className="flex gap-10">
            <button className="bg-blue-200 p-1 text-sm rounded-sm w-20 font-serif hover:bg-white duration-200">Sign Up</button>
            <button className="bg-blue-200 p-1 text-sm rounded-sm w-20 font-serif hover:bg-white duration-200">Sign In</button>
        </div>
    </nav>
    
    </>

}

export default Header