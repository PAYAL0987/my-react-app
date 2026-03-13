import React, {useContext} from 'react'
import UserContext from'../context/UserContext'

function profile() {
     const {User} = useContext(UserContext)
     if (!user) return <div>please login</div>

     return <div>welcome {user.username}</div>
}

export default Profile