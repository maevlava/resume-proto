import { Link } from "react-router";
import ScoreCircle from "~/components/ScoreCircle";
import { STATIC_BASE_URL } from "../../constants";

export const ResumeCard = ({ resume: { id, jobTitle, companyName, feedback, imagePath } }: { resume: Resume }) => {
    return (
        <Link
            to={`/resume/${id}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] transition-all duration-300 hover:-translate-y-1 hover:border-[#CE7D63]/50 hover:shadow-[0_16px_40px_-12px_rgba(206,125,99,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE7D63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"
        >
            <div className="flex items-start justify-between gap-4 p-5">
                <div className="flex min-w-0 flex-col gap-1">
                    {companyName && (
                        <h2 className="truncate text-xl font-semibold text-[#F3DFD8]">{companyName}</h2>
                    )}
                    {jobTitle && (
                        <h3 className="truncate text-sm font-medium text-[#CE7D63]">{jobTitle}</h3>
                    )}
                    {!companyName && !jobTitle && (
                        <h3 className="text-sm font-semibold text-[#F3DFD8]">Resume</h3>
                    )}
                </div>
                <div className="flex-shrink-0">
                    <ScoreCircle score={feedback!.overallScore} />
                </div>
            </div>

            <div className="relative mx-5 mb-5 overflow-hidden rounded-xl border border-[#2A2A2A]">
                <img
                    src={STATIC_BASE_URL + '/' + imagePath!}
                    alt={jobTitle ? `Resume preview for ${jobTitle}` : "Resume preview"}
                    className="h-[350px] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] max-sm:h-[250px]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F0F0F]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
        </Link>
    );
};


