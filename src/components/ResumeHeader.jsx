import { MdOutlineEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import '../styles/ResumeHeader.css'

function ResumeHeader({personalInfo}){
    return (
        <div className="resumeHeaderContainer">
            <div>
                {personalInfo.name && (<h1>{personalInfo.name}</h1>)}
            </div>
            <div className="personalInfos">
                {personalInfo.email && (<div><MdOutlineEmail />{personalInfo.email}</div>)}
                {personalInfo.phone && (<div><FaPhone />{personalInfo.phone}</div>)}
               {personalInfo.address && (<div><CiLocationOn />{personalInfo.address}</div>)}
            </div>
        </div>
    )
}

export default ResumeHeader