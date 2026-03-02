import NextAuth from "next-auth"
import Credentials from 'next-auth/providers/credentials'


export const { handlers, signIn, signOut, auth } = NextAuth({
    session: {
        strategy: 'jwt'
    },
    pages: {
        signIn: "/sign-in"
    },
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {}
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null
                }

                try {
                    const res = await fetch("http://localhost:5001/auth/login", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            email: credentials.email,
                            password: credentials.password
                        })
                    })

                    if (!res.ok) return null

                    const data = await res.json()

                    const user = data.data.user
                    const token = data.data.token

                    if (!user || !token) return null

                    return {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        createdAt: user.createdAt,

                        accessToken: token
                    }
                } catch (error) {
                    throw error
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id
                token.name = user.name
                token.email = user.email
                token.createdAt = user.createdAt
                token.accessToken = user.accessToken
            }
            return token
        },

        async session({ session, token }) {
            session.user.id = token.id as string
            session.user.name = token.name as string
            session.user.email = token.email as string
            session.user.createdAt = token.createdAt as string
            session.accessToken = token.accessToken as string

            return session
        }
    }
})