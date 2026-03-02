'use server'

import { signIn } from "@/auth"
import { AuthError } from "next-auth"
import { loginValidation } from "../zod"


export const login = async (prevState: any, formData: FormData) => {
    const validatedData = loginValidation.safeParse(
        Object.fromEntries(formData.entries())
    )

    if (!validatedData.success) {
        return {
            error: validatedData.error.flatten().fieldErrors
        }
    }

    const { email, password } = validatedData.data

    try {
        await signIn("credentials", {
            email,
            password,
            redirectTo: "/"
        })
    } catch (error) {
        if (error instanceof AuthError) {
            if (error.type === "CredentialsSignin") {
                return { message: "Invalid credentials" }
            }
            return { message: "Auth error" }
        }

        throw error
    }

    return null
}