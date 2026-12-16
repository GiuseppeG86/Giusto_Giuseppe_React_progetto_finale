import { useForm } from "react-hook-form"
import { useNavigate } from "react-router";
import { UserContext } from "../../Context/UserContext";
import { useContext } from "react";

function Register () {

    const {register, handleSubmit, formState:{errors}} = useForm();
    const navigate = useNavigate();
    const {signUp} = useContext(UserContext);

    async function submit (user_data) {
        await signUp({
          email: user_data.email,
          password: user_data.password,
          options: {
            data: {
                first_name: user_data.first_name,
                last_name: user_data.last_name,
                username: user_data.username
            }
          }
        })
        // console.log(data);
        
        navigate('/');
    }    

    return (
        <>
        <div className="flex justify-center my-30">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <div className="flex justify-center">
                  <legend className="fieldset-legend text-xl m-0">Register</legend>
                </div>
                <form action="" onSubmit={handleSubmit(submit)}>    
                    <input type="text" className="input my-3" placeholder="First Name"
                        {...register("first_name", {required: "Field required"})} />
                    {errors.first_name && ( <p role="alert" className="p-1 bg-red-600 inline rounded-sm font-semibold text-sm">{errors.first_name.message}</p>)}    
                    <input type="text" className="input my-3" placeholder="Last Name"
                        {...register("last_name", {required: "Field required"})} />
                    {errors.last_name && ( <p role="alert" className="p-1 bg-red-600 inline rounded-sm font-semibold text-sm">{errors.last_name.message}</p>)}    
                    <input type="text" className="input my-3" placeholder="Username"
                        {...register("username", {required: "Field required"})} />
                    {errors.username && ( <p role="alert" className="p-1 bg-red-600 inline rounded-sm font-semibold text-sm">{errors.username.message}</p>)}    
                    <input type="email" className="input my-3" placeholder="Email"
                        {...register("email", {required: "Field required"})} />
                    {errors.email && ( <p role="alert" className="p-1 bg-red-600 inline rounded-sm font-semibold text-sm">{errors.email.message}</p>)}    
                    <input type="password" className="input my-3" placeholder="Password" 
                        {...register("password", {required: "Field required", minLength: 8})}/>
                    {errors.password && ( <p role="alert" className="p-1 bg-red-600 inline rounded-sm font-semibold text-sm">{errors.password.message}</p>)}                    
                    <div className="flex justify-center">
                    <button className="btn btn-neutral mt-4">Register</button>
                    </div>                    
                </form>
            </fieldset>
        </div>
        </>
    )
}

export default Register