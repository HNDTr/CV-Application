import { useState } from "react"
import PersonalForm from "./PersonalForm"
import Resume from "./Resume"
import '../styles/App.css'

function App(){
    const [personalInfo, setPersonalInfo] = useState({name:'', email:'', phone:'', address:''})
    const [editInfo, setEditInfo] = useState(-1)
    const [tempPersonalInfo, setTempPersonalInfo] = useState(personalInfo)


  function onChange(e, label) {
    setTempPersonalInfo({
      ...tempPersonalInfo,
      [label]: e.target.value
    })
  }

    //UNDERSTAND THE WAY THIS SPREAD 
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

        setEditInfo(prev =>
            prev === sectionIndex ? -1 : sectionIndex
        )
    }

    return (
        <div className="mainContainer">
            <div className="formContainer">
                <div className="formHeader">
                    <h2>Personal Details</h2>
                    <button onClick={() => EditInfo('personal')}>Edit</button>
                </div>
                {editInfo == 0 && <PersonalForm onChange={onChange} onSubmit={onSubmitPersonalInfo} personalInfo={tempPersonalInfo}></PersonalForm>}
            </div>
            <div className="resumeContainer">
                <Resume personalInfo={personalInfo}></Resume>
            </div>
        </div>
    )
}

export default App