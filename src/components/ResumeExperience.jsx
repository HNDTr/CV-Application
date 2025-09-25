import '../styles/ResumeExperience.css'

function ResumeExperience({experienceInfo}){
    return (
        <div>
            <div className='sectionTitleContainer'>
                <h3 className='educationTitle'>Experience</h3>
            </div>
            {experienceInfo.map(experience => 
                {
                   return experience.hide === false && 
                    (<div className='experienceInfoContainer'>
                        <div className="experienceTitleContainer">
                            <div className='companyNameContainer'>
                                <h4 className='text'>{experience.company}</h4>
                                {experience.position && <h4 className='text'>- {experience.position}</h4>}
                                {experience.location && <h4 className='text'>| {experience.location}</h4>}
                            </div>
                            <div className='experienceDatesContainer'>
                                <h4 className='text'>{experience.start}</h4>
                                {experience.end && <h4 className='text'>-  {experience.end}</h4>}
                            </div>
                        </div>
                        <div>
                            <p className='text-block'>{experience.description}</p>
                        </div>
                    </div>
                    )
                }
            )}
        </div>
    )
}

export default ResumeExperience