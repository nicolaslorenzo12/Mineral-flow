import {ReactNode, useContext} from 'react'
import SecurityContext from '../context/SecurityContext.ts'

export interface RouteGuardProps {
    children: ReactNode; // This accepts any valid react node. So you might send a component or a text, does not matter
}

export function RouteGuard({children}: RouteGuardProps) {
    //useContest hook is used to access values from Security context and it retrieves isAuthenticated and login
    const {isAuthenticated, login} = useContext(SecurityContext) // useContext is a hook used to access the values of a React context

    if (isAuthenticated()) {
        return children
    } else {
        return <button onClick={login}>Login</button>
    }
}