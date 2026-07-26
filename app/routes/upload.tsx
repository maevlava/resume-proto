import Navbar from "~/components/Navbar";
import { useEffect, useState } from "react";
import { FileUploader } from "~/components/FileUploader";
import { useUpload } from "../../hooks/useUpload";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router";

const inputClass = "w-full rounded-lg border border-[#2A2A2A] !bg-[#0F0F0F] px-4 py-2.5 !text-[#F3DFD8] caret-[#F3DFD8] outline-none transition-colors placeholder:!text-[#676665] focus:border-[#CE7D63] focus:ring-1 focus:ring-[#CE7D63] [&:-webkit-autofill]:[-webkit-text-fill-color:#F3DFD8] [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0px_1000px_#0F0F0F_inset]"

const Upload = () => {
    const { isLoading, auth } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (!auth.isAuthenticated && !isLoading) navigate("/auth?next=/")
    }, [auth.isAuthenticated, isLoading])

    const { uploader } = useUpload()
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusText, setStatusText] = useState("");
    const [file, setFile] = useState<File | null>(null)
    const [formError, setFormError] = useState<string | null>(null)

    const handleFileSelect = (file: File | null) => {
        setFile(file)
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setFormError(null)

        if (!file) {
            setFormError("Please attach your resume before analyzing.")
            return
        }

        const form = e.currentTarget
        const formData = new FormData(form)
        const companyName = formData.get('company-name') as string
        const jobTitle = formData.get('job-title') as string
        const jobDescription = formData.get('job-description') as string

        handleAnalyze({ companyName, jobTitle, jobDescription, file })
    }

    const handleAnalyze = async ({ companyName, jobTitle, jobDescription, file }: {
        companyName: string,
        jobTitle: string,
        jobDescription: string,
        file: File
    }) => {
        setIsProcessing(true)
        setFormError(null)
        try {
            setStatusText("Uploading resume...")
            const response = await uploader.Upload(companyName, jobTitle, jobDescription, file)
            if (!response.ok) {
                setFormError("Couldn't upload your resume. Please try again.")
                return
            }
            let resume = await response.json()

            setStatusText("Analyzing resume...")
            const AIFeedback = await uploader.AIFeedback(resume.resumeID)
            if (!AIFeedback.ok) {
                setFormError("Couldn't analyze your resume. Please try again.")
                return
            }
            resume = await AIFeedback.json()

            setStatusText("Analysis complete!")
            navigate(`/resume/${resume.resumeID}`)
        } catch (err) {
            setFormError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
        } finally {
            setIsProcessing(false)
        }
    }

    return (
        <main className={"min-h-screen bg-[#0F0F0F] text-[#F3DFD8]"}>
            <Navbar />
            <section className={"mx-auto max-w-6xl px-6 py-16"}>
                <div className={"grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"}>
                    <div className={"flex flex-col gap-4"}>
                        <span className={"text-sm font-semibold uppercase tracking-[0.2em] text-[#CE7D63]"}>
                            AI resume review
                        </span>
                        <h1 className={"text-4xl leading-[1.05] tracking-tight md:text-5xl"}>
                            Smart feedback for your dream&nbsp;job
                        </h1>
                        <h2 className={"text-xl text-[#B8B6B4] md:text-2xl"}>
                            Drop your resume for an ATS score and improvement tips.
                        </h2>
                    </div>

                    <div className={"w-full rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] p-6 md:p-8"}>
                        {isProcessing ? (
                            <div className={"flex flex-col items-center gap-6 py-6 text-center"}>
                                <img
                                    src={"/images/resume-scan.gif"}
                                    alt={"Analyzing your resume"}
                                    className={"w-full max-w-xs rounded-xl"}
                                />
                                <p className={"text-lg font-semibold text-[#F3DFD8]"}>{statusText}</p>
                            </div>
                        ) : (
                            <form id={"upload-form"} onSubmit={handleSubmit} className={"flex w-full flex-col gap-5"}>
                                <div className={"flex flex-col gap-1.5"}>
                                    <label htmlFor={"company-name"} className={"text-sm font-medium text-[#B8B6B4]"}>Company name</label>
                                    <input
                                        id={"company-name"} name={"company-name"} type={"text"}
                                        placeholder={"Company Name"}
                                        className={inputClass}
                                    />
                                </div>
                                <div className={"flex flex-col gap-1.5"}>
                                    <label htmlFor={"job-title"} className={"text-sm font-medium text-[#B8B6B4]"}>Job title</label>
                                    <input
                                        id={"job-title"} name={"job-title"} type={"text"}
                                        placeholder={"Job Title"}
                                        className={inputClass}
                                    />
                                </div>
                                <div className={"flex flex-col gap-1.5"}>
                                    <label htmlFor={"job-description"} className={"text-sm font-medium text-[#B8B6B4]"}>Job description</label>
                                    <textarea
                                        rows={5} id={"job-description"} name={"job-description"}
                                        placeholder={"Job Description"}
                                        className={`${inputClass} resize-y`}
                                    />
                                </div>
                                <div className={"flex flex-col gap-1.5"}>
                                    <label htmlFor={"uploader"} className={"text-sm font-medium text-[#B8B6B4]"}>Upload resume</label>
                                    <FileUploader onFileSelect={handleFileSelect} />
                                </div>

                                {formError && (
                                    <p role={"alert"} className={"rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300"}>
                                        {formError}
                                    </p>
                                )}

                                <button
                                    type={"submit"}
                                    className={"inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#CE7D63] px-6 py-3 text-base font-semibold text-[#0F0F0F] transition-colors hover:bg-[#CE7D63]/85 active:bg-[#CE7D63]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"}
                                >
                                    Analyze Resume
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
};
export default Upload;
