import base_profile from "../../assets/base_profile.png"
import { UserContext } from "../../Context/UserContext"
import { useContext } from "react"

function Profile () {

    const {user, profile} = useContext(UserContext)
    return (
        <>
        {user && profile && (
            <>
            <div className="hero bg-base-200 min-h-screen">
              <div className="hero-content flex-col lg:flex-row-reverse">
                <img
                  alt="profile picture"
                  src={base_profile}
                  className="max-w-sm rounded-lg shadow-2xl"
                />
                <div>
                  <h1 className="text-5xl font-bold">{user.user_metadata.username}</h1>
                  <p className="py-6">Full Name: {user.user_metadata.first_name} {user.user_metadata.last_name}</p>
                  <p className="py-6">Username: {user.user_metadata.username}</p>
                  <p className="py-6">Email: {user.user_metadata.email}</p>
                </div>
              </div>
            </div>
            </>
        )}
        </>
    )
}

export default Profile