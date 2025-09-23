import '../styles/ResumeEducation.css'

function ResumeEducation({educationInfo}){
    return (
        <div>
            <div className='sectionTitleContainer'>
                <h3 className='educationTitle'>Education</h3>
            </div>
            <div className='schoolInfoContainer'>
                <div className='schoolNameContainer'>
                    <h4 className='text'>{educationInfo.school}</h4>
                    {educationInfo.location && <h4 className='text'>- {educationInfo.location}</h4>}
                </div>
                <div className='schoolDatesContainer'>
                    <h4 className='text'>{educationInfo.start}</h4>
                    {educationInfo.end && <h4 className='text'>-  {educationInfo.end}</h4>}
                </div>
            </div>
            <h4 className='text'>{educationInfo.degree}</h4>
        </div>
    )
}

export default ResumeEducation