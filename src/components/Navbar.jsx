import { FaBars, FaRegUserCircle } from "react-icons/fa";


const Navbar = () => {
    return (
        <div className='flex justify-between py-5 px-4 shadow-sm mb-8'>
            <button>
                <FaBars size={20} />
            </button>
            <button>
                <FaRegUserCircle size={20} />
            </button>
        </div>
    )
}

export default Navbar