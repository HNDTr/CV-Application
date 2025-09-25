import { useState } from "react"
import { CiEdit } from "react-icons/ci";
import { IoIosClose } from "react-icons/io";
import PersonalForm from "./PersonalForm"
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import Resume from "./Resume"
import '../styles/App.css'

function App(){
    const [personalInfo, setPersonalInfo] = useState({name:'Example Name', email:'example@gmail.com', phone:'123-456-7890', address:'123 example st'})
    const [tempPersonalInfo, setTempPersonalInfo] = useState(personalInfo)
    const [educationInfo, setEducationInfo] = useState({school:'Example University', degree:'Bachelor of Arts in Computer Science', start: '2001-01-01', end:'2010-01-01', location:'Somewhere, ABC'})
    const [tempEducationInfo, setTempEducationInfo] = useState(educationInfo)
    const [experienceInfo, setExperienceInfo] = useState([{id: 0, hide: false, company: 'Orange Corp', position:'Software Engineer', start:'08/2020', end:'present', location:'New York, NY', description:'Designed and prototyped user interface patterns for various clients in various industries, ranging from self-service apps within the telecommunications-sector to mobile games for IOS and Android'}, {id: 1, hide: false, company: 'Banana Corp', position:'Software Engineer', start:'08/2016', end:'08/2020', location:'San Francisco, CA', description:'Designed and prototyped user interface patterns for various clients in various industries, ranging from self-service apps within the telecommunications-sector to mobile games for IOS and Android'}])
    const [tempExperienceInfo, setTempExperienceInfo] = useState(experienceInfo)
    const [editExpInfo, setEditExpInfo] = useState(-1);   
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

    function onChangeExperienceInfo(e, id, label){
        setTempExperienceInfo(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, [label]: e.target.value } // update only the matched object
                    : item // keep others the same
        ))
    }

    function onAddExperienceInfo(){
        const id = crypto.randomUUID();;
        setTempExperienceInfo(prev => [
            ...prev,
            { 
                id: id, // or some unique id generator
                hide: false,
                company: 'New Experience',
                position: '', 
                start: '',
                end: '', 
                location: '',
                description:''
            }
        ])
    }

    function onDeleteExperience(id){
        setExperienceInfo(prev => 
            prev.filter(item => item.id !== id))
        setTempExperienceInfo(prev => prev.filter(item => item.id !== id));
    }

    function onHideExperience(id){
        setExperienceInfo(prev => 
            prev.map(item => item.id === id ? {...item, hide: !item.hide} : item))
        // setTempExperienceInfo(experienceInfo)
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

    function onSubmitExperienceInfo(e){
        e.preventDefault()
        setExperienceInfo(tempExperienceInfo)
        setEditExpInfo(-1);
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
                    if (section === "experience"){
                        setTempExperienceInfo(experienceInfo);
                        setEditExpInfo(-1);
                    }
                    return sectionIndex
                }
            }   
        )
    }
  

    function EditExpInfo(id){
        setEditExpInfo(prev => {
            if(prev === id){
                setTempExperienceInfo(experienceInfo)
                return -1
            } 
                return id
            }   
        )
    }

    return (
        <div className="mainContainer">
            <div className="formContainer">
                <div className="sectionContainer">
                    <div className="formHeader">
                        <h2>Personal Details</h2>
                         {/*Update Icons */}
                        {editInfo == 0 ? <IoIosClose  onClick={() => EditInfo('personal')} className="closeIcon"/> : <CiEdit onClick={() => EditInfo('personal')} className="editIcon"/>}
                    </div>
                    {editInfo == 0 && <PersonalForm onChange={onChangePersonalInfo} onSubmit={onSubmitPersonalInfo} personalInfo={tempPersonalInfo}></PersonalForm>}
                </div>
                <div className="sectionContainer">
                    <div className="formHeader">
                        <h2>Education</h2>
                         {/*Update Icons */}
                        {editInfo == 1 ? <IoIosClose  onClick={() => EditInfo('education')} className="closeIcon"/> : <CiEdit onClick={() => EditInfo('education')} className="editIcon"/>}
                    </div>
                    {editInfo == 1 && <EducationForm onChange={onChangeEducationInfo} onSubmit={onSubmitEducationInfo} educationInfo={tempEducationInfo}></EducationForm>}
                </div>
                <div className="sectionContainer">
                    <div className="formHeader">
                        <h2>Experience</h2>
                        {/*Update Icons */}
                        {editInfo == 2 ? <IoIosClose  onClick={() => EditInfo('experience')} className="closeIcon"/> : <CiEdit onClick={() => EditInfo('experience')} className="editIcon"/>}
                    </div>
                    {editInfo == 2 && <ExperienceForm onSubmit={onSubmitExperienceInfo} onChange={onChangeExperienceInfo} experienceInfo={tempExperienceInfo} onAdd={onAddExperienceInfo} onDelete={onDeleteExperience} onHide={onHideExperience} editInfo={editExpInfo} onEdit={EditExpInfo}></ExperienceForm>}
                </div>
            </div>
            <div className="resumeContainer">
                <Resume personalInfo={personalInfo} educationInfo={educationInfo} experienceInfo={experienceInfo}></Resume>
            </div>
        </div>
    )
}

export default App