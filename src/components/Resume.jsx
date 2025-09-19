import ResumeHeader from "./ResumeHeader"
import '../styles/Resume.css'

function Resume({personalInfo}){

    return (
        <div className="resumeContainer">
            <ResumeHeader personalInfo={personalInfo}></ResumeHeader>
        </div>
    )
}

export default Resume