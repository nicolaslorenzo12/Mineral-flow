import axios from 'axios'

// if the token is defined it sets the authorization header in axio's default header to Bearer token
export function addAccessTokenToAuthHeader(token: string | undefined) {
    if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
        removeAccessTokenFromAuthHeader()
    }
}

export function removeAccessTokenFromAuthHeader() {
    // This removes the authorization header from the common header used by axios
    delete axios.defaults.headers.common['Authorization']
}
