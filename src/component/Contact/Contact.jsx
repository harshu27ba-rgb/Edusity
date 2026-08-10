import React from 'react'
import './Contact.css'
import icon_msg from '../../assets/msg-icon.png'
import mail_ison from '../../assets/mail-icon.png'
import phone_ison from '../../assets/phone-icon.png'
import location_ison from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'




const Contact = () => {

const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "50a80398-5776-4d61-89d5-14284eed7750");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  
  return (
    <div className='contact'>
        <div className="contact-column">
            <h3>Send Us a Message <img src={icon_msg} alt="" /> </h3>
            <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
            <ul>
                <li><img src={mail_ison}alt="" />contact@edusity.dev</li>
                <li><img src={phone_ison}alt="" />+1 123-456-7894</li>
                <li><img src={location_ison}alt="" />77 Massousset cambridge <br /> 01234 MA, United State</li>
            </ul>
        </div>
        <div className="contact-column">
          <form onSubmit={onSubmit} >
            <label>Your Name</label>
            <input type="text" name='name' placeholder='Enter Your Name' required />
            <label>Phone No</label>
            <input type="text" name='phone' placeholder='Enter Your mobile number' required   />
            <label>Write your message Here</label>
            <textarea name="message" rows={"6"} placeholder='Enter Your Message' required></textarea>
            <button type='submit' className='btn dark-btn'>Submit <img src={white_arrow} alt="" /> </button>
          </form>
          <span>{result}</span>
        </div>
      
    </div>
  )
}

export default Contact
