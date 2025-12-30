import React, { useState } from 'react';

const Contact = () => {
  // 1. Define your professional email ID
  const myEmail = "pragatikumawat2141@gmail.com"; 

  // 2. State for the button text
  const [copyStatus, setCopyStatus] = useState('Copy Email');

  // 3. Function to copy the email to the clipboard
  const handleCopy = () => {
    // Use the modern clipboard API
    navigator.clipboard.writeText(myEmail)
      .then(() => {
        setCopyStatus('Copied!');
        // Reset the button text after a short delay
        setTimeout(() => setCopyStatus('Copy Email'), 2000);
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
        setCopyStatus('Error Copying');
      });
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Contact Me</h2>
      <p>I'm currently open for new opportunities. Feel free to reach out directly via email!</p>
      
      {/* 4. Display the Email and Copy Button */}
      <div className="email-container">
        <a 
          href={`mailto:${myEmail}`} 
          className="email-link"
        >
          {myEmail}
        </a>
        <button 
          onClick={handleCopy} 
          className="copy-button"
        >
          {copyStatus}
        </button>
      </div>
      
      {/* Optional: Add a link to your LinkedIn/GitHub */}
       </section>
  );
};

export default Contact;