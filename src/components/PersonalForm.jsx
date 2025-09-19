// import {useState} from 'react'

function PersonalForm({onChange, onSubmit, personalInfo}){
    // const [fullName, setFullName] = useState('');
    // const [email, setEmail] = useState('');
    // const [phone, setPhone] = useState('');
    // const [address, setAddress] = useState('');

    // const [personalInfo, setPersonalInfo] = useState({name:'', email:'', phone:'', address:''})

    // function onChange(e, label){
    //     setPersonalInfo({...personalInfo, [label]: e.target.value})
    // }

    // function onEdit(){

    // }


    return (
        <div>
            {/* <h2 className='header'>Personal Details</h2> */}
            <form onSubmit={onSubmit}>
                <label htmlFor="name">Full name</label>
                <input type="text" id='name' onChange={(e) => onChange(e, 'name')} value={personalInfo.name}/> 

                <label htmlFor="email">Email</label>
                <input type="email" id='email' onChange={(e) => onChange(e, 'email')} value={personalInfo.email}/> 

                <label htmlFor="phone">Phone number</label>
                <input type="number" id='phone' onChange={(e) => onChange(e, 'phone')} value={personalInfo.phone}/> 

                <label htmlFor="address">Address</label>
                <input type="text" id='address' onChange={(e) => onChange(e, 'address')} value={personalInfo.address}/> 

                <div>
                    {/* <button type="button" onClick={onEdit}>Edit</button> */}
                    <button type="submit">Submit</button>
                </div>
            </form>
        </div>
    )

}

export default PersonalForm