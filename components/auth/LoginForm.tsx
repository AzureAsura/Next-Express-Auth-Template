'use client'

import { login } from "@/lib/actions/auth"
import { useActionState } from "react"

const LoginForm = () => {


    const [state, formAction] = useActionState(login, null)
    return (
        <div>

            <form action={formAction}>
                <input name="email" />
                <input name="password" type="password" />
                <button type="submit">Login</button>

                {state?.message && <p>{state.message}</p>}
            </form></div>
    )
}

export default LoginForm