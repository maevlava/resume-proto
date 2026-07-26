import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useLocation, useNavigate } from "react-router";

export const meta = () => ([
    { title: "Vireya | Auth" },
    { name: "description", content: "Log into your account" }
])

const Spinner = () => (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
        <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.37 0 0 5.37 0 12h4z" />
    </svg>
)

type Mode = "signin" | "signup"

export const Auth = () => {
    const { isLoading, auth } = useAuth()
    const location = useLocation()
    const next = location.search.split("next=")[1]
    const navigate = useNavigate()
    const [mode, setMode] = useState<Mode>("signin")
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!isLoading && auth.isAuthenticated) navigate(next)
    }, [auth.isAuthenticated, isLoading, next])

    function switchMode(nextMode: Mode) {
        setMode(nextMode)
        setError(null)
    }

    async function HandleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setError(null)
        const form = new FormData(e.currentTarget)
        const email = form.get('email') as string
        const password = form.get('password') as string
        setSubmitting(true)
        try {
            if (mode === "signup") {
                const username = form.get('username') as string
                await auth.SignUp(username, email, password)
            } else {
                await auth.SignIn(email, password)
            }
        } catch (err) {
            const fallback = mode === "signup"
                ? "Couldn't create your account. Please try again."
                : "Couldn't sign you in. Check your details and try again."
            setError(err instanceof Error ? err.message : fallback)
        } finally {
            setSubmitting(false)
        }
    }

    let content
    if (isLoading) {
        content = (
            <button disabled className={"w-full animate-pulse rounded-full bg-[#2A2A2A] px-6 py-3 text-base font-semibold text-[#676665]"}>
                Signing you in...
            </button>
        )
    } else if (auth.isAuthenticated) {
        content = (
            <button
                onClick={auth.SignOut}
                className={"inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#2A2A2A] px-6 py-3 text-base font-semibold text-[#F3DFD8] transition-colors hover:border-[#CE7D63]/60 hover:text-[#CE7D63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"}
            >
                Sign out
            </button>
        )
    } else {
        content = (
            <form className={"flex w-full flex-col gap-5"} onSubmit={HandleSubmit}>
                {mode === "signup" && (
                    <div className={"flex w-full flex-col gap-1.5"}>
                        <label htmlFor={"username"} className={"text-sm font-medium text-[#B8B6B4]"}>Username</label>
                        <input
                            id={"username"} name={"username"} type={"text"} placeholder={"yourname"} required
                            className={"w-full rounded-lg border border-[#2A2A2A] !bg-[#0F0F0F] px-4 py-2.5 !text-[#F3DFD8] caret-[#F3DFD8] outline-none transition-colors placeholder:!text-[#676665] focus:border-[#CE7D63] focus:ring-1 focus:ring-[#CE7D63] [&:-webkit-autofill]:[-webkit-text-fill-color:#F3DFD8] [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0px_1000px_#0F0F0F_inset]"}
                        />
                    </div>
                )}
                <div className={"flex w-full flex-col gap-1.5"}>
                    <label htmlFor={"email"} className={"text-sm font-medium text-[#B8B6B4]"}>Email</label>
                    <input
                        id={"email"} name={"email"} type={"email"} placeholder={"test@example.com"} required
                        className={"w-full rounded-lg border border-[#2A2A2A] !bg-[#0F0F0F] px-4 py-2.5 !text-[#F3DFD8] caret-[#F3DFD8] outline-none transition-colors placeholder:!text-[#676665] focus:border-[#CE7D63] focus:ring-1 focus:ring-[#CE7D63] [&:-webkit-autofill]:[-webkit-text-fill-color:#F3DFD8] [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0px_1000px_#0F0F0F_inset]"}
                    />
                </div>
                <div className={"flex w-full flex-col gap-1.5"}>
                    <label htmlFor={"password"} className={"text-sm font-medium text-[#B8B6B4]"}>Password</label>
                    <input
                        id={"password"} name={"password"} type={"password"} placeholder={"********"} required
                        className={"w-full rounded-lg border border-[#2A2A2A] !bg-[#0F0F0F] px-4 py-2.5 !text-[#F3DFD8] caret-[#F3DFD8] outline-none transition-colors placeholder:!text-[#676665] focus:border-[#CE7D63] focus:ring-1 focus:ring-[#CE7D63] [&:-webkit-autofill]:[-webkit-text-fill-color:#F3DFD8] [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0px_1000px_#0F0F0F_inset]"}
                    />
                </div>

                {error && (
                    <p role={"alert"} className={"rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300"}>
                        {error}
                    </p>
                )}

                <button
                    type={"submit"}
                    disabled={submitting}
                    className={"mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#CE7D63] px-6 py-3 text-base font-semibold text-[#0F0F0F] transition-colors hover:bg-[#CE7D63]/85 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"}
                >
                    {submitting && <Spinner />}
                    {submitting ? (mode === "signup" ? "Creating account..." : "Signing in...") : (mode === "signup" ? "Sign up" : "Sign in")}
                </button>

                <p className={"flex items-center justify-center gap-1.5 text-center text-sm text-[#676665]"}>
                    {mode === "signup" ? (
                        <>
                            Already have an account?
                            <button
                                type={"button"}
                                onClick={() => switchMode("signin")}
                                className={"font-medium text-[#CE7D63] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] rounded"}
                            >
                                Sign in
                            </button>
                        </>
                    ) : (
                        <>
                            Don't have an account?
                            <button
                                type={"button"}
                                onClick={() => switchMode("signup")}
                                className={"font-medium text-[#CE7D63] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] rounded"}
                            >
                                Sign up
                            </button>
                        </>
                    )}
                </p>
            </form>
        )
    }

    const heading1 = mode === "signup" ? "Create an Account" : "Welcome"
    const heading2 = mode === "signup" ? "Sign Up to Start Your Job Journey" : "Log In to Continue Your Job Journey"

    return (
        <div className={"relative flex min-h-screen items-center justify-center bg-[url('/images/bg-auth.svg')] bg-cover bg-center px-6"}>
            <div className={"absolute inset-0 bg-[#0F0F0F]/80"} />
            <div className={"relative z-10 w-full max-w-md rounded-2xl bg-gradient-to-b from-[#CE7D63]/50 to-[#CE7D63]/5 p-[1px] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"}>
                <section className={"flex flex-col gap-8 rounded-2xl bg-[#1A1A1A] p-10"}>
                    <div className={"flex flex-col items-center gap-2 text-center"}>
                        <span className={"mb-1 flex h-10 w-10 items-center justify-center rounded-lg bg-[#CE7D63] text-lg font-bold text-[#0F0F0F]"}>
                            V
                        </span>
                        <h1 className={"text-3xl font-bold tracking-tight text-[#F3DFD8]"}>{heading1}</h1>
                        <h2 className={"text-[#B8B6B4]"}>{heading2}</h2>
                    </div>
                    {content}
                </section>
            </div>
        </div>
    );
};
export default Auth;

