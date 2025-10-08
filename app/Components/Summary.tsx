import React from "react";
import ScoreGauge from "./ScoreGauge";
import ScoreBadge from "./ScoreBadge";
// import { title } from "process";
const Category = ({title,score}:{title: string, score:number}) =>{
    const textColor = score>70? "text-green-600": score > 49 ? "text-yellow-600": "text-red-600"
    return (
        <div className="resume-summary">
            <div className="category">
                <div className="flex flex-row gap-2 items-center justify-center">
                    <p className="text-2xl">{title}</p>
                    <ScoreBadge score={score}></ScoreBadge>
                </div>

                    <p className="text-2xl">
                        <span className={textColor}>{score}</span>/100
                    </p>
            </div>
        <div className={textColor}></div>
    </div>
    )
}
const Summary = ({ feedback }: { feedback: Feedback }) => {
  return (
    <div className="shadow-md w-full rounded-2xl bg-white">
      <div className="flex flex-row items-center gap-8 p-4">
        <ScoreGauge score={feedback.overallScore}></ScoreGauge>
        <div className="flex flex-col gap-2">
            <h2 className="font-bold text-2xl">Your resume score</h2>
            <p className="text-sm text-gray-500">This score is calculated based on the variables listed below</p>
        </div>
      </div>
      <Category title="tone & style" score={feedback.toneAndStyle.score}></Category>
      <Category title="Content" score={feedback.content.score}></Category>
      <Category title="Structure" score={feedback.structure.score}></Category>
      <Category title="Skills" score={feedback.skills.score}></Category>
    </div>
  );
};

export default Summary;
