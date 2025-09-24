import ResumeHeader from "./ResumeHeader"
import ResumeEducation from "./ResumeEducation"
import ResumeExperience from "./ResumeExperience"
import '../styles/Resume.css'

function Resume({personalInfo, educationInfo, experienceInfo}){

    return (
        <div className="resumeContainer">
            <ResumeHeader personalInfo={personalInfo}></ResumeHeader>
            <ResumeEducation educationInfo={educationInfo}></ResumeEducation>
            <ResumeExperience experienceInfo={experienceInfo}></ResumeExperience>
        </div>
    )
}

export default Resume