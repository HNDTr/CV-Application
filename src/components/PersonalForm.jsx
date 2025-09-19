// import {useState} from 'react'
import '../styles/PersonalForm.css'


function PersonalForm({onChange, onSubmit, personalInfo}){
    return (
        <div className='container'>
            <form onSubmit={onSubmit}>
                <div className='inputContainer'>
                    <label htmlFor="name">Full name</label>
                    <input type="text" id='name' onChange={(e) => onChange(e, 'name')} value={personalInfo.name}/> 
                </div>

                <div className='inputContainer'>
                    <label htmlFor="email">Email</label>
                    <input type="email" id='email' onChange={(e) => onChange(e, 'email')} value={personalInfo.email}/> 
                </div>

                <div className='inputContainer'>
                    <label htmlFor="phone">Phone number</label>
                    <input type="number" id='phone' onChange={(e) => onChange(e, 'phone')} value={personalInfo.phone}/> 
                </div>
                <div className='inputContainer'>
                    <label htmlFor="address">Address</label>
                    <input type="text" id='address' onChange={(e) => onChange(e, 'address')} value={personalInfo.address}/> 
                </div>

                <div>
                    <button type="submit">Submit</button>
                </div>
            </form>
        </div>
    )

}

export default PersonalForm