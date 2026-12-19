import { UserContext } from "../../Context/UserContext"
import { useContext, useState, useEffect } from "react"
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import routes from "../../router/routes";
import supabase from "../../database/Supabase";

function profileSettings () {

    const {editProfile} = useContext(UserContext)
    const {register, handleSubmit, formState: {errors}} = useForm();
    const navigate = useNavigate();
    const [file, setFile] = useState();
    const [preview, setPreview] = useState();
    const {profile, getUser} = useContext(UserContext);
    function submit (data) {
        editProfile(data);
        navigate(routes.profile);
    }
    function handleChange (e) {
        setFile(() => e.target.files[0]);
    }

    useEffect(() => {
        if(file) {
            const imageURL = URL.createObjectURL(file);
            setPreview(() => imageURL);
        }
    }, [file]);

    async function handleImageSubmit (e) {
        e.preventDefault();
        const fileExt = file.name.split(".").pop();
        const fileName = `${profile.id}${Math.random()}.${fileExt}`;
        await supabase.storage.from("avatars").upload(fileName, file);
        await supabase
            .from("profiles")
            .upsert({id: profile.id, avatar_url: fileName})
            .select();
        await getUser();
        navigate(routes.profile);
    }

    

    return (
        <>
        <div className="flex justify-center my-30">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <div className="flex justify-center">
                  <legend className="fieldset-legend text-xl m-0">Edit profile</legend>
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
                    <div className="flex justify-center">
                    <button className="btn btn-neutral mt-4">Edit</button>
                    </div>                    
                </form>
            </fieldset>
        </div>
        <div className="flex justify-center my-30">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <div className="flex justify-center">
                  <legend className="fieldset-legend text-xl m-0">Edit profile image</legend>
                </div>
                <form action="" onSubmit={handleImageSubmit}>    
                    <input type="file" className="file-input my-3" placeholder="First Name" onChange={handleChange}/>                     
                    <div className="flex justify-center">
                    <button className="btn btn-neutral mt-4">Update image</button>
                    </div>                    
                </form>
            </fieldset>
            {preview &&
                <img src={preview} alt="new profile image" className="w-80"/>
            }
        </div>
        </>
    )
}

export default profileSettings