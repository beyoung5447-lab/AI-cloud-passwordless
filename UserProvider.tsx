import React, { useState } from 'react'
import { User, UserContext } from './UserContext';

interface ProviderProps {
  children: React.ReactNode;
}

const UserProvider: React.FC<ProviderProps> = ({children}) => {
    const [user, setUser]= useState<User|
    null>(null);
    const login=(user:User)=>{
        setUser(user);
    }
    const logout =()=>{
        setUser(null);
    }
  return (
   <UserContext.Provider value={{user,login,logout}}>
    {children}
   </UserContext.Provider>
  )
}

export default UserProvider