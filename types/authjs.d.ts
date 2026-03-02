import "next-auth"
import "next-auth/jwt"

declare module "next-auth" {
    interface User {
        id: string,
        name: string,
        email: string,
        createdAt: string,
        accessToken?: string
    }

    interface Session {
        accessToken?: string
        user: {
            id: string
            name: string,
            email: string,
            createdAt: string
        }
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id?: string
        name?: string
        email?: string
        createdAt?: string
        accessToken?: string
    }
}