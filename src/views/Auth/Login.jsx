import { useContext } from "react";
import { useNavigate } from "react-router";
import { UserContext } from "../../Context/UserContext";
import { useForm } from "react-hook-form";


function Login () {
    
    const {register, handleSubmit, formState: {errors}} = useForm();
    const navigate = useNavigate();
    const {login} = useContext(UserContext);

    async function submit (user_data) {
        await login({
            email: user_data.email,
            password: user_data.password
        });

        navigate('/');
    };

    return (
        <>
        <div className="flex justify-center my-30">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <div className="flex justify-center">
                  <legend className="fieldset-legend text-xl m-0">Register</legend>
                </div>
                <form action="" onSubmit={handleSubmit(submit)}>   
                    <input type="email" className="input my-3" placeholder="Email"
                        {...register("email", {required: "Field required"})} />
                    {errors.email && ( <p role="alert" className="p-1 bg-red-600 inline rounded-sm font-semibold text-sm">{errors.email.message}</p>)}    
                    <input type="password" className="input my-3" placeholder="Password" 
                        {...register("password", {required: "Field required", minLength: 8})}/>
                    {errors.password && ( <p role="alert" className="p-1 bg-red-600 inline rounded-sm font-semibold text-sm">{errors.password.message}</p>)}                    
                    <div className="flex justify-center">
                    <button className="btn btn-neutral mt-4">Login</button>
                    </div>                    
                </form>
            </fieldset>
        </div>  
        </>
    )
}

export default Login