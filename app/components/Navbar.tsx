import { useAuth } from "hooks/useAuth";
import { Link, useNavigate } from "react-router";

const Navbar = () => {

    const { auth } = useAuth()
    const navigate = useNavigate()

    const handleSignOut = async () => {
        await auth.SignOut()
        navigate("/auth?next=/")
    }

    return (
        <nav className="sticky top-0 z-50 border-b border-[#1F1F1F] bg-[#0F0F0F]/85 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <Link
                    to="/"
                    className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#CE7D63] text-lg font-bold text-[#0F0F0F]">
                        V
                    </span>
                    <p className="text-2xl font-bold tracking-tight text-[#F3DFD8]">Vireya</p>
                </Link>

                <div className="inline-flex items-center gap-3">
                    <button
                        onClick={handleSignOut}
                        className="rounded-full border border-[#2A2A2A] px-5 py-2 text-sm font-medium text-[#F3DFD8]/80 transition-colors hover:border-[#CE7D63]/60 hover:text-[#F3DFD8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"
                    >
                        Sign out
                    </button>
                    <Link
                        to="/upload"
                        className="inline-flex items-center gap-2 rounded-full bg-[#CE7D63] px-5 py-2 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-[#CE7D63]/85 active:bg-[#CE7D63]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 19V5M5 12l7-7 7 7" />
                        </svg>
                        Upload resume
                    </Link>
                </div>
            </div>
        </nav>
    )
}
export default Navbar;
