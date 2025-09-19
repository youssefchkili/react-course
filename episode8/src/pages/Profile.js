import { ChangeProfile } from "../components/ChangeProfile";
import { useContext } from "react";
import { AppContext } from "../App";


export const Profile = () => {
    const {userName} = useContext(AppContext);
    return (
        <div> 
            Profile, user is: {userName} 
            <ChangeProfile  />
        </div>

    )
};