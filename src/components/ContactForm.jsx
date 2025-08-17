import React from 'react'
import './ContactForm.css';
import Button from './Button';
import { TiMessages } from "react-icons/ti";
import { MdAddIcCall } from "react-icons/md";
import { MdEmail } from "react-icons/md";




const ContactForm = () => {

  const onViaCall =() =>{
   
        console.log("i am from call");
  }

  const onSubmit = (event)=>{
     event.preventDefault();
    console.log("name".target[0].value);
    console.log("email".target[1].value.value);
    console.log("text".target[2]);
  }


  return (
    <section className='container'>
        <div className='form'>
        <div className='top-btn'>
             <Button
                    text="VIA SUPPORT CHAT"
                    icon={<TiMessages fontSize="20px"/>}
                />


             <Button 
                onClick={onViaCall}
                    text="VIA CALL"
                    icon={<MdAddIcCall fontSize="20px"/>}
                />
        </div>
                 <Button className="outline-btn"
                    text="VIA EMAIL FORM"
                    icon={<MdEmail fontSize="20px"/>}

                />

                 <form 
                  onSubmit={onSubmit}
                 >
                  <div className='form-container'>
                      <input type='text' name='Name'/>
                     <label htmlFor='Name'>Name</label>
                  </div>


                  <div className='form-container'>
                      <input type='email' name='email'/>
                       <label htmlFor='email'>E-MAIL</label>
                  </div>


                  <div className='form-container'>
                      <textarea type='text' rows={7}/>
                       <label htmlFor='text'>Text</label>
                  </div>

                  <div style={{
                    display:"flex",
                    justifyContent:"end",
                  }}>
                      <Button
                    text="SUBMIT"
                    
                />
                  </div>
                  
        </form>
        </div>


     


        {/* img */}
        <div className='img'>
             <img src="/images/contact.png" alt='BG-LOGO'  />
           </div>
    </section>
  )
}

export default ContactForm