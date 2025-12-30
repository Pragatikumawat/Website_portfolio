// Define the Home component
const Home = () => {
  return (
    // The main landing section
    <section id="home" className="home-section">
      <h1>Hello, I'm Pragati!</h1>
      <p>Welcome to my portfolio.</p>
      
      
      {/* You'll add your profile picture, brief intro, and a call-to-action here */}
      <div className="home-content">  I am a quality engineer with 2+years of experience, primarily focused on financial tech sector. My passion is ensuring high quality of 
        android and ios applications. I specialize in end to end test automation using java and 
        selenium and a little appium. I have successfully driven adoption of these tools. 
        I am known for proactive and collaborative team member. I am now seeking for remote
         work to leverage my skills in automation.

My hardest project was checking the security of a new online payment system 
that held credit card details. The tough part was making sure it wasn't just safe 
from outside hackers, but also that trusted users couldn't trick the system to steal 
money or change data. I had to learn how to do advanced security tests, like trying 
to trick the system with code (SQL injection) and checking that all private financial 
details were locked up with strong encryption. Finishing this project made me very 
confident in checking that any money-saving app, like yours, is completely safe and 
secure for everyone.




  </div>
      
    </section>
  );
};

// Export the component
export default Home;