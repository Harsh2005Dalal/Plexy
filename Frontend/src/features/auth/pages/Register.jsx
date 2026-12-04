import { useState } from 'react'
import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router'

const Register = () => {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const user = useSelector(state => state.auth.user);
    const loading = useSelector(state => state.auth.loading);

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log({ username, email, password })
    }

    if(!loading && user){
        return <Navigate to="/" replace/>
    }

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#070709] via-[#140b06] to-[#261105] px-4 py-12 text-zinc-100">
            {/* Ambient dark-orange background glows */}
            <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-orange-600/15 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-amber-600/10 blur-3xl" />

            <div className="relative w-full max-w-md rounded-2xl border border-orange-500/20 bg-zinc-950/75 p-8 shadow-2xl shadow-orange-950/50 backdrop-blur-xl">
                <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

                <div className="mb-8 text-center">
                    <h1 className="bg-gradient-to-r from-zinc-100 via-orange-100 to-orange-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
                        Create an account
                    </h1>
                    <p className="mt-2 text-sm text-zinc-400">
                        Get started by filling in your details below
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="username"
                            className="mb-1.5 block text-sm font-medium text-zinc-300"
                        >
                            Username
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            required
                            autoComplete="username"
                            placeholder="johndoe"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 transition outline-none focus:border-orange-500/70 focus:ring-2 focus:ring-orange-500/20"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="mb-1.5 block text-sm font-medium text-zinc-300"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 transition outline-none focus:border-orange-500/70 focus:ring-2 focus:ring-orange-500/20"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="mb-1.5 block text-sm font-medium text-zinc-300"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            autoComplete="new-password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 transition outline-none focus:border-orange-500/70 focus:ring-2 focus:ring-orange-500/20"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-2 w-full cursor-pointer rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-950/50 transition hover:from-orange-500 hover:via-orange-400 hover:to-amber-500 focus:ring-2 focus:ring-orange-500/50 focus:outline-none active:scale-[0.99]"
                    >
                        Create Account
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-zinc-400">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        className="font-medium text-orange-400 transition-colors hover:text-orange-300"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Register