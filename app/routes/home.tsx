import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import { ResumeCard } from "~/components/ResumeCard";
import { useAuth } from "../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { useStore } from "../../hooks/useStore";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Vireya" },
        { name: "description", content: "Insight for Every Job You Want" },
    ];
}

const ResumeCardSkeleton = () => (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A]">
        <div className="flex items-start justify-between gap-4 p-5">
            <div className="flex flex-col gap-2">
                <div className="h-5 w-32 animate-pulse rounded bg-[#2A2A2A]" />
                <div className="h-3 w-24 animate-pulse rounded bg-[#2A2A2A]" />
            </div>
            <div className="h-10 w-10 animate-pulse rounded-full bg-[#2A2A2A]" />
        </div>
        <div className="mx-5 mb-5 h-[350px] animate-pulse rounded-xl bg-[#2A2A2A] max-sm:h-[250px]" />
    </div>
)

export default function Home() {
    const { store } = useStore()
    const [resumes, setResumes] = useState<Resume[]>([])
    const [resumesLoading, setResumesLoading] = useState(true)
    const { isLoading, auth } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (!auth.isAuthenticated && !isLoading) navigate("/auth?next=/")
    }, [auth.isAuthenticated, isLoading])

    useEffect(() => {
        (async () => {
            setResumesLoading(true)
            const resumes = await store.getResumes()
            setResumes(resumes)
            setResumesLoading(false)
        })()
    }, [])

    const showEmptyState = !resumesLoading && resumes.length === 0

    return <div className="min-h-screen ">
        <main className={"bg-[#0F0F0F] text-[#F3DFD8]"}>
            <Navbar />
            <section className={"mx-auto max-w-6xl px-6 pb-20 pt-14"}>
                <div className={"grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.3fr_1fr]"}>
                    <div className={"flex flex-col gap-5"}>
                        <span className={"text-sm font-semibold uppercase tracking-[0.2em] text-[#CE7D63]"}>
                            AI-powered resume review
                        </span>
                        <h1 className={"text-5xl leading-[0.95] tracking-tighter md:text-7xl"}>
                            Your Resume Insights Dashboard
                        </h1>
                        <h2 className={"text-2xl font-medium text-[#CE7D63] md:text-3xl"}>
                            Make every resume count.
                        </h2>
                        <p className={"max-w-xl text-lg leading-relaxed text-[#B8B6B4]"}>
                            Vireya analyzes your experience against the role you're applying for,
                            highlights strengths, and points out blind spots you may not notice.
                        </p>
                    </div>
                    <div
                        className={"aspect-[4/5] w-full rounded-3xl border border-[#1F1F1F] bg-[url('/images/sebelaheding.jpeg')] bg-center bg-cover shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"}>
                    </div>
                </div>

                <div className={"mt-16 rounded-3xl border-4 border-[#1F1F1F] p-6"}>
                    <div className={"mb-6 flex items-center justify-between border-b border-[#1F1F1F] pb-4"}>
                        <h1 className={"text-2xl font-bold tracking-tight md:text-3xl"}>MY RESUMES</h1>
                        {!resumesLoading && resumes.length > 0 && (
                            <span className={"rounded-full border border-[#2A2A2A] px-3 py-1 text-sm text-[#B8B6B4]"}>
                                {resumes.length} {resumes.length === 1 ? "resume" : "resumes"}
                            </span>
                        )}
                    </div>

                    {resumesLoading && (
                        <div className={"grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
                            <ResumeCardSkeleton />
                            <ResumeCardSkeleton />
                            <ResumeCardSkeleton />
                        </div>
                    )}

                    {!resumesLoading && resumes.length > 0 && (
                        <div className={"grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
                            {resumes.map((resume) => (
                                <ResumeCard key={resume.id} resume={resume} />
                            ))}
                        </div>
                    )}

                    {showEmptyState && (
                        <div className={"flex flex-col items-center gap-4 rounded-2xl border border-dashed border-[#2A2A2A] px-6 py-16 text-center"}>
                            <span className={"flex h-14 w-14 items-center justify-center rounded-full bg-[#1F1F1F]"}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#CE7D63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 19V5M5 12l7-7 7 7" />
                                </svg>
                            </span>
                            <div className={"flex flex-col gap-1"}>
                                <p className={"text-lg font-semibold text-[#F3DFD8]"}>No resumes yet</p>
                                <p className={"text-[#B8B6B4]"}>Upload one to see your first insights.</p>
                            </div>
                            <Link
                                to={"/upload"}
                                className={"mt-2 rounded-full bg-[#CE7D63] px-6 py-3 text-base font-semibold text-[#0F0F0F] transition-colors hover:bg-[#CE7D63]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"}
                            >
                                Upload resume
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        </main>
    </div>
}
