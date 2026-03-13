import React from "react";
import Usercontext from "./UserContext";


const UserContextProvider = ({children}) => {
    const [user, setUser] = React.userState(null)
    return(
        <UserContextProvider value ={user,, setUser}>
        {children}
        </UserContextProvider>
    )
}

export default UserContextProvider