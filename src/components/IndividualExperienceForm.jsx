import '../styles/IndividualExpForm.css'

function IndividualExperienceForm({onSubmit, onChange, experienceDetails}){

    const id = experienceDetails.id;


    return (
        <div className='experienceFormContainer'>
            <form onSubmit={onSubmit}>
                <div className='inputContainer'>
                    <label htmlFor="company">Company Name</label>
                    <input type="text" id='company' onChange={(e) => onChange(e, id, 'company')} value={experienceDetails.company}/> 
                </div>

                <div className='inputContainer'>
                    <label htmlFor="position">Position Title</label>
                    <input type="text" id='text' onChange={(e) => onChange(e, id, 'position')} value={experienceDetails.position}/> 
                </div>

                <div className='inputDateContainer'>
                    <div>
                        <label htmlFor="start">Start Date</label>
                        <input type="text" id='start' onChange={(e) => onChange(e, id, 'start')} value={experienceDetails.start}/> 
                    </div>
                    <div>
                        <label htmlFor="end">End Date</label>
                        <input type="text" id='end' onChange={(e) => onChange(e, id, 'end')} value={experienceDetails.end}/> 
                    </div>
                </div>
                <div className='inputContainer'>
                    <label htmlFor="location">Location</label>
                    <input type="text" id='location' onChange={(e) => onChange(e, id, 'location')} value={experienceDetails.location}/> 
                </div>
                <div className='inputContainer'>
                    <label htmlFor="description">Description</label>
                    <textarea name="description" id="description" onChange={(e) => onChange(e, id, 'description')} value={experienceDetails.description} rows={5}></textarea>
                </div>

                <div>
                    <button type="submit">Submit</button>
                </div>
            </form>
        </div>
    )
}

export default IndividualExperienceForm