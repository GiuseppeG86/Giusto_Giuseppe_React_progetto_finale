import base_profile from "../../assets/base_profile.png"
import { UserContext } from "../../Context/UserContext"
import { useContext, useEffect, useState } from "react"
import { FaEdit } from "react-icons/fa";
import { Link } from "react-router";
import routes from "../../router/routes";
import supabase from "../../database/Supabase";

function Profile () {

    const {user, profile} = useContext(UserContext);
    const [avatar, setAvatar] = useState();

    async function getAvatar () {
      if (profile) {
        const {data, error} = await supabase.storage
          .from ("avatars")
          .download(profile.avatar_url);
        const url = URL.createObjectURL(data);
        setAvatar(url);
      }
    }

    useEffect(() => {
      getAvatar();
    }, [profile]);

    return (
        <>
        {user && profile && (
            <>
            <div className="hero bg-base-200 min-h-screen">
              <div className="flex gap-20 p-15 rounded bg-mist-600">
                <img
                  alt="profile picture"
                  src={avatar ?? base_profile}
                  className="max-w-sm rounded-lg shadow-2xl"
                />
                <div>
                  <h1 className="text-7xl font-bold mb-8">{profile.username}</h1>
                  <p className="py-4 text-xl"><span className="underline underline-offset-3">Full Name</span>: {profile.first_name} {user.user_metadata.last_name}</p>
                  <p className="py-4 text-xl"><span className="underline underline-offset-3">Username</span>: {profile.username}</p>
                  <p className="py-4 text-xl"><span className="underline underline-offset-3">Email</span>: {user.user_metadata.email}</p>
                  <Link className="text-xl btn" to={routes.profile_settings}><FaEdit className="inline"/> Edit</Link>
                </div>
              </div>
            </div>
            </>
        )}
        </>
    )
}

export default Profile