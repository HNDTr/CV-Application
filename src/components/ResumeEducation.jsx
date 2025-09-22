import '../styles/ResumeEducation.css'

function ResumeEducation({educationInfo}){
    return (
        <>
            <h2 className='text'>{educationInfo.school}</h2>
            <h2 className='text'>{educationInfo.degree}</h2>
            <h2 className='text'>{educationInfo.start}</h2>
            <h2 className='text'>{educationInfo.end}</h2>
            <h2 className='text'>{educationInfo.location}</h2>
        </>
    )
}

export default ResumeEducation