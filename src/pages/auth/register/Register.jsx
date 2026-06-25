import { useForm } from "react-hook-form";
import img1 from '../../../assets/authImage.png'


const Register = () => {
    const{register, handleSubmit, formState: {errors}} = useForm();
    const handleRegistration =(data)=>{
        console.log(data);

    }
    return (
        <div  className="flex items-center justify-between gap-10 p-10">
            <form className="flex-1" onSubmit={handleSubmit(handleRegistration)}>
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
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral bg-lime-400 text-2xl mt-4">Register</button>
        </fieldset>
            </form>
            <div  className="flex-1">
                <img src={img1} alt="" />
            </div>
            
        </div>
        
    );
};

export default Register;