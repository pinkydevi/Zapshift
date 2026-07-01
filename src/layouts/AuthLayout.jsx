
import { Outlet } from 'react-router';
import Logo from '../components/Logo';

const AuthLayout = () => {
    return (
        <div className='max-w-7xl mx-auto '>
            <Logo></Logo>
            <div className='flex h-full '>
                <div className='flex-1'>
                    <Outlet></Outlet>

                </div>
            </div>
            
            
        </div>
    );
};

export default AuthLayout;