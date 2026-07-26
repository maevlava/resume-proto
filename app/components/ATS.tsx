import {cn} from "~/utils";
import {TriangleAlert} from "lucide-react";

const ATS = ({
                 score,
                 suggestions,
             }: {
    score: number;
    suggestions: { type: "good" | "improve"; tip: string }[];
}) => {
    return (
        <div
            className={cn(
                "rounded-2xl shadow-md w-full bg-gradient-to-b to-light-white p-8 flex flex-col gap-4",
                score > 69
                    ? "bg-badge-green"
                    : score > 49
                        ? "bg-badge-yellow"
                        : "bg-badge-red"
            )}
        >
            <div className="flex flex-row gap-4 items-center">
                <img
                    src={
                        score > 69
                            ? "/icons/ats-good.svg"
                            : score > 49
                                ? "/icons/ats-warning.svg"
                                : "/icons/ats-bad.svg"
                    }
                    alt="ATS"
                    className="w-10 h-10"
                />
                <p className="text-2xl font-semibold">ATS Score - {score}/100</p>
            </div>
            <div className="flex flex-col gap-2">
                <p className="font-medium text-xl">
                    How well does your resume pass through Applicant Tracking Systems?
                </p>
                <p className="text-lg text-gray-900">
                    Your resume was scanned like an employer would. Here's how it
                    performed:
                </p>
                {suggestions.map((suggestion, index) => (
                    <div className="flex flex-row gap-2 items-center" key={index}>
                        {suggestion.type === "good" ? (
                            <img
                                src={"/icons/check.svg"}
                                alt="ATS"
                                className="w-4 h-4"
                            />
                        ):(
                            <TriangleAlert className={"text-badge-yellow-text w-4 h-4"} strokeWidth={1.5}/>
                        )}
                        <p className="text-lg text-gray-900">{suggestion.tip}</p>
                    </div>
                ))}
                <p className="text-lg text-gray-900">
                    Want a better score? Improve your resume by applying the suggestions
                    listed below.
                </p>
            </div>
        </div>
    );
};

export default ATS;
