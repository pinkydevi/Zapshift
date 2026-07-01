import { useForm } from 'react-hook-form';
import img1 from '../../../assets/authImage.png'
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation, useNavigate,  } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';

const Login = () => {
    const {register, formState:errors, handleSubmit} = useForm();
   
    const {loginUser} = useAuth();
    const location = useLocation();
    console.log('login page',location);
    const navigate = useNavigate();
    

    const handleLogin = (data)=>{
        console.log(data);
        loginUser(data.email,data.password)
        .then(result =>{
            console.log(result)
             navigate(location?.state || '/')
        })
        .catch(error=>{
            console.log(error)
        })

    }

    return (
       <div  className="flex items-center justify-between gap-10 p-10">
                   <form className="flex-1" onSubmit={handleSubmit(handleLogin)} >
                        <fieldset className="fieldset">
                 <label className="label">Email</label>
                 <input type="email" {...register("email",{ required: true })}  className="input" placeholder="Email" />
                 {errors.email?.type === 'required' && <p className="text-red-500">Email is required</p>}
       
                 {/* Password */}
                 <label className="label">Password</label>
                 <input type="password" {...register("password",{ required: true, minLength:6,  maxLength: 20 })} className="input" placeholder="Password" />
                 {
                   errors.password?.type === 'required' && <p className="text-red-500">Password is required</p>
                 }
                 
                 <button className="btn btn-neutral bg-lime-400 text-2xl mt-4">Login</button>
                 <p > Don't have an account <Link  to="/register" 
                 state={location.state}
                 className='underline  font-bold' >Register</Link></p>
               </fieldset>
               <SocialLogin></SocialLogin>
                   </form>
                   <div  className="flex-1">
                       <img src={img1} alt="" />
                   </div>
                   
               </div>
    );
};

export default Login;