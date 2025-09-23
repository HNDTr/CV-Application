import { useState } from "react"
import { CiEdit } from "react-icons/ci";
import { IoIosClose } from "react-icons/io";
import PersonalForm from "./PersonalForm"
import EducationForm from "./EducationForm";
import Resume from "./Resume"
import '../styles/App.css'

function App(){
    const [personalInfo, setPersonalInfo] = useState({name:'Example Name', email:'example@gmail.com', phone:'123-456-7890', address:'123 example st'})
    const [tempPersonalInfo, setTempPersonalInfo] = useState(personalInfo)
    const [educationInfo, setEducationInfo] = useState({school:'Example University', degree:'Bachelor of Arts in Computer Science', start: '2001-01-01', end:'2010-01-01', location:'Somewhere, ABC'})
    const [tempEducationInfo, setTempEducationInfo] = useState(educationInfo)
    const [editInfo, setEditInfo] = useState(-1)


    function onChangePersonalInfo(e, label) {
        setTempPersonalInfo({
        ...tempPersonalInfo,
        [label]: e.target.value
        })
    }

    function onChangeEducationInfo(e, label) {
        setTempEducationInfo({
            ...tempEducationInfo,
            [label]: e.target.value
        })
    }

    function onSubmitEducationInfo(e){
        e.preventDefault()
        setEducationInfo(tempEducationInfo)
        setEditInfo(-1)
    }

    function onSubmitPersonalInfo(e){
        e.preventDefault()
        setPersonalInfo(tempPersonalInfo)
        setEditInfo(-1) // exit edit mode
    }

    function EditInfo(section){
        const sectionMap = {
            personal: 0,
            education: 1,
            experience: 2,
        }

        const sectionIndex = sectionMap[section]

        setEditInfo(prev => {
            if(prev === sectionIndex){
                return -1
            } else {
                    // opening edit mode → reset temp state
                    if (section === "personal") {
                        setTempPersonalInfo(personalInfo);
                    }
                    if (section === "education") {
                        setTempEducationInfo(educationInfo);
                    }
                    return sectionIndex
                }
            }   
        )
    }

    return (
        <div className="mainContainer">
            <div className="formContainer">
                <div className="sectionContainer">
                    <div className="formHeader">
                        <h2>Personal Details</h2>
                        {editInfo == 0 ? <IoIosClose  onClick={() => EditInfo('personal')} className="closeIcon"/> : <CiEdit onClick={() => EditInfo('personal')} className="editIcon"/>}
                    </div>
                    {editInfo == 0 && <PersonalForm onChange={onChangePersonalInfo} onSubmit={onSubmitPersonalInfo} personalInfo={tempPersonalInfo}></PersonalForm>}
                </div>
                <div className="sectionContainer">
                    <div className="formHeader">
                        <h2>Education</h2>
                        {editInfo == 1 ? <IoIosClose  onClick={() => EditInfo('education')} className="closeIcon"/> : <CiEdit onClick={() => EditInfo('education')} className="editIcon"/>}
                    </div>
                    {editInfo == 1 && <EducationForm onChange={onChangeEducationInfo} onSubmit={onSubmitEducationInfo} educationInfo={tempEducationInfo}></EducationForm>}
                </div>
            </div>
            <div className="resumeContainer">
                <Resume personalInfo={personalInfo} educationInfo={educationInfo}></Resume>
            </div>
        </div>
    )
}

export default App