import IndividualExperienceForm from "./IndividualExperienceForm"


function ExperienceForm({onSubmit, onChange, experienceInfo, onAdd, onHide, onDelete, editInfo, onEdit}){

    return (
        <div>
            {experienceInfo.map(experience => (
                <div key={experience.id}>
                    <h4>{experience.company}</h4>
                    {editInfo === experience.id && (
                        <IndividualExperienceForm
                            onSubmit={onSubmit}
                            onChange={onChange}
                            experienceDetails={experience}
                        />
                    )}
                    <div>
                        <button onClick={() => onEdit(experience.id)}>Edit</button>
                        <button onClick={() => onDelete(experience.id)}>Delete</button>
                        <button onClick={() => onHide(experience.id)}>Hide</button>
                    </div>
                </div>
            ))}
            <button onClick={onAdd}>Add Experience</button>

        </div>
    )
}

export default ExperienceForm