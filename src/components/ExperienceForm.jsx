import '../styles/ExperienceForm.css'
import { FaTrashAlt } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { LuPencilLine } from "react-icons/lu";
import IndividualExperienceForm from "./IndividualExperienceForm"


function ExperienceForm({onSubmit, onChange, experienceInfo, onAdd, onHide, onDelete, editInfo, onEdit}){

    return (
        <div>
            {experienceInfo.map(experience => (
                <div key={experience.id} >
                    <div className="experienceContainer" >
                        <h4>{experience.company}</h4>
                        <div className='iconsContainer'>
                            <LuPencilLine className='icon' onClick={() => onEdit(experience.id)}/>
                            <FaTrashAlt className='icon' onClick={() => onDelete(experience.id)}></FaTrashAlt>
                            <FaEyeSlash className='icon' onClick={() => onHide(experience.id)}/>
                        </div>
                    </div>
                     {editInfo === experience.id && (
                        <IndividualExperienceForm
                            onSubmit={onSubmit}
                            onChange={onChange}
                            experienceDetails={experience}
                        />
                    )}
                </div>
            ))}
            <button onClick={onAdd}>Add Experience</button>

        </div>
    )
}

export default ExperienceForm