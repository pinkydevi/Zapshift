import { useForm } from "react-hook-form";
import img1 from '../../../assets/authImage.png'
import useAuth from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import axios from 'axios';


const Register = () => {
    const{register, handleSubmit, formState: {errors}} = useForm();
       
    const { registerUser, updateUserProfile } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    console.log('in register',location);
    const handleRegistration =(data)=>{
        console.log(data);
        const profileImg = data.photo[0];
        registerUser(data.email,data.password)
        .then(result =>{
            console.log(result.user)
            // store the image to formdata
            const formData = new FormData();
            formData.append('image',profileImg);
            // Get the URL
            const image_Api_URL = `https://api.imgbb.com/1/upload?expiration=600&key=${import.meta.env.VITE_Image_Host}`

            axios.post(image_Api_URL,formData)
            .then(res =>{
                console.log('after image upload ',res.data.data.url)

                // update user email
                const userProfile = {
                    displayName : data.name,
                    photoURL  : res.data.data.url
                }
                updateUserProfile(userProfile)
                .then(()=>{
                    console.log("update Profile")

                    navigate(location?.state || '/')

                })
                .catch(error => console.log(error));


            })
        })
        .catch(error =>{
            console.log(error)

        })
       
        

    }
    return (
        <div  className=" flex items-center justify-between gap-10 p-10">
            <form className=" card-body  " onSubmit={handleSubmit(handleRegistration)}>
                 <fieldset className="fieldset">
                    {/* Name */}

                    <label className="label">Name</label>
          <input type="name" {...register("name",{ required: true })}  className="input" placeholder="Name" />
          {errors.name?.type === 'required' && <p className="text-red-500">Name is required</p>}
          {/* email */}
          <label className="label">Email</label>
          <input type="email" {...register("email",{ required: true })}  className="input" placeholder="Email" />
          {errors.email?.type === 'required' && <p className="text-red-500">Email is required</p>}
                    {/* Image */}
          <label className="label">Image</label>
          <input type="file" {...register("photo",{ required: true })}  className="file-input" placeholder="Email" />
          {errors.photo?.type === 'required' && <p className="text-red-500">Email is required</p>}


          {/* Password */}
          <label className="label">Password</label>
          <input type="password" {...register("password",{ required: true, minLength:6,  maxLength: 20 })} className="input" placeholder="Password" />
          {
            errors.password?.type === 'required' && <p className="text-red-500">Password is required</p>
          }
          
          <button className="btn btn-neutral bg-lime-400 text-2xl mt-4">Register</button>

        <p>Already have an account <Link to="/login"
        state={location.state}
        className="underline font-bold">Login</Link></p>

          
        </fieldset>
        <SocialLogin></SocialLogin>
            </form>
            <div  className="flex-1">
                <img src={img1} alt="" />
            </div>
            
        </div>
        
    );
};

export default Register;