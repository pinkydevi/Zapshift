import { NavLink } from 'react-router';
import logo from '../assets/logo.png'

const Logo = () => {
    return (
        <div >
          <NavLink to="/" className='flex items-end'>   <img src={logo} />
            <h1 className='text-3xl font-bold -ms-2'>ZapShift</h1></NavLink>
            
        </div>
    );
};


export default Logo;