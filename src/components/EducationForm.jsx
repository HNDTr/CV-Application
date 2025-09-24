// import {useState} from 'react'
import '../styles/PersonalForm.css'


function EducationForm({onChange, onSubmit, educationInfo}){
    return (
        <div className='container'>
            <form onSubmit={onSubmit}>
                <div className='inputContainer'>
                    <label htmlFor="school">School</label>
                    <input type="text" id='school' onChange={(e) => onChange(e, 'school')} value={educationInfo.school}/> 
                </div>

                <div className='inputContainer'>
                    <label htmlFor="degree">Degree</label>
                    <input type="text" id='degree' onChange={(e) => onChange(e, 'degree')} value={educationInfo.degree}/> 
                </div>

                <div className='inputContainer'>
                    <div>
                        <label htmlFor="start">Start Date</label>
                        <input type="date" id='start' onChange={(e) => onChange(e, 'start')} value={educationInfo.start}/> 
                    </div>
                    <div>
                        <label htmlFor="end">End Date</label>
                        <input type="date" id='end' onChange={(e) => onChange(e, 'end')} value={educationInfo.end}/> 
                    </div>
                </div>
                <div className='inputContainer'>
                    <label htmlFor="location">Location</label>
                    <input type="text" id='location' onChange={(e) => onChange(e, 'location')} value={educationInfo.location}/> 
                </div>

                <div>
                    <button type="submit">Submit</button>
                </div>
            </form>
        </div>
    )
}

export default EducationForm