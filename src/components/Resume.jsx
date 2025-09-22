import ResumeHeader from "./ResumeHeader"
import ResumeEducation from "./ResumeEducation"
import '../styles/Resume.css'

function Resume({personalInfo, educationInfo}){

    return (
        <div className="resumeContainer">
            <ResumeHeader personalInfo={personalInfo}></ResumeHeader>
            <ResumeEducation educationInfo={educationInfo}></ResumeEducation>
        </div>
    )
}

export default Resume