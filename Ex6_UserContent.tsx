import React from 'react'
import LoginForm from './LoginForm'
import UserHeader from './UserHeader'
import UserProfile from './UserProfile'
import UserProvider from './UserProvider'

const Ex6_UserContent: React.FC = () => {
    return (
        <UserProvider>
            <UserHeader />
            <LoginForm />

            <UserProfile />
        </UserProvider>
    )
}

export default Ex6_UserContent