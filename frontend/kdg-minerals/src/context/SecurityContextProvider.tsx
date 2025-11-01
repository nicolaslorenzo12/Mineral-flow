import {ReactNode, useEffect, useState} from 'react'
import SecurityContext from './SecurityContext'
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from '../services/auth'
import {isExpired} from 'react-jwt'
import Keycloak from 'keycloak-js'

interface IWithChildren {
    children: ReactNode
}

const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
}
const keycloak: Keycloak = new Keycloak(keycloakConfig)

export default function SecurityContextProvider({children}: IWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<string | undefined>(undefined)

    useEffect(() => {
        //When the component mounts we initialize keycloak with the option to require a login immediately. If the  user is not authenticated he/she will be
        //redirected to the keycloak login page
        keycloak.init({onLoad: 'login-required'})
    }, [])

    keycloak.onAuthSuccess = () => {
        // If the user is successfully authenticated the access token will added to the authorization header
        addAccessTokenToAuthHeader(keycloak.token)
        // If the user is successfully authenticated loggedInUser state is updated with the user's name that comes in the access token
        setLoggedInUser(keycloak.idTokenParsed?.given_name)
    }

    keycloak.onAuthLogout = () => {
        // If the user logs out the access token is then removed from the authorization header
        removeAccessTokenFromAuthHeader()
    }

    keycloak.onAuthError = () => {
        // If an error occurs during the authentication proccess the access token is then removed from the authorization header
        removeAccessTokenFromAuthHeader()
    }

    // if the access token expires, it tries to refresh the token. If the refresh is successful, the authorization header and the loggedInUser state are updated
    keycloak.onTokenExpired = () => {
        keycloak.updateToken(-1).then(function () {
            addAccessTokenToAuthHeader(keycloak.token)
            setLoggedInUser(keycloak.idTokenParsed?.given_name)
        })
    }

    //This method calls Keycloak's login method
    function login() {
        keycloak.login()
    }

    //This method calls Keycloak's logout method with a redirect option, the user is sent to that specified url
    function logout() {
        const logoutOptions = {redirectUri: import.meta.env.VITE_REACT_APP_URL}
        keycloak.logout(logoutOptions)
    }

    // This function checks if there is a valid token and if it has not expired, if that is the case it returns true otherwise it returns false
    function isAuthenticated() {
        if (keycloak.token) return !isExpired(keycloak.token)
        else return false
    }

    return (

        // We use Provider component which allows me to pass data to all child components that need access to the context
            <SecurityContext.Provider
                value={{
                    isAuthenticated,
                    loggedInUser,
                    login,
                    logout,
                }}
            >
                {children}
            </SecurityContext.Provider>
    )
}
