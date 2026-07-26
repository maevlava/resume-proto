import ScoreGauge from "~/components/ScoreGauge";
import ScoreBadge from "~/components/ScoreBadge";

const Category= ({title, score}: {title: string, score: number}) => {
    const textColor = score > 70 ? 'text-badge-green': score > 49 ? 'text-badge-yellow' : 'text-badge-red'

    return (
        <div className={"resume-summary"}>
            <div className={"category"}>
                <div className={"flex flex-row gap-2 items-center justify-between"}>
                    <p className={"text-xl text-[#F2EED8]"}>{title}</p>
                    <ScoreBadge score={score}/>
                </div>
                <p className={"text-xl text-[#F2EED8]"}>
                    <span className={textColor}>{score}</span>/100
                </p>
            </div>
        </div>
    )
}

const Summary = ({feedback} : {feedback: Feedback}) => {
    return (
        <div className={"bg-dark-100 rounded-2xl shadow-md w-full"}>
            <div className={"flex flex-row items-center p-4 gap-8"}>
                <ScoreGauge score={feedback.overallScore}/>
                <div className={"flex flex-col gap-2 pt-4"}>
                    <h2 className={"text-3xl font-bold"}>Your Resume Score</h2>
                    <p className={"text-md leading-5 text-gray-500"}>
                        This score is calculated based on the variable listed below
                    </p>
                </div>
            </div>
            <Category title={"Tone & Style"} score={feedback.toneAndStyle.score}/>
            <Category title={"Content"} score={feedback.content.score}/>
            <Category title={"Structure"} score={feedback.structure.score}/>
            <Category title={"Skills"} score={feedback.skills.score}/>
        </div>
    )
}

export default Summary;