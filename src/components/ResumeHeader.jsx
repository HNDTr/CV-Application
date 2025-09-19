import { MdOutlineEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import '../styles/ResumeHeader.css'

function ResumeHeader({personalInfo}){
    return (
        <div className="resumeHeaderContainer">
            <div>
                {personalInfo.name && (<h1 className="name">{personalInfo.name}</h1>)}
            </div>
            <div className="personalInfos">
                {personalInfo.email && (<div className="infoContainer"><MdOutlineEmail />{personalInfo.email}</div>)}
                {personalInfo.phone && (<div className="infoContainer"><FaPhone />{personalInfo.phone}</div>)}
               {personalInfo.address && (<div className="infoContainer"><CiLocationOn />{personalInfo.address}</div>)}
            </div>
        </div>
    )
}

export default ResumeHeader