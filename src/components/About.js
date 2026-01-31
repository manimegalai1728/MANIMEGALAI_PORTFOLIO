import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-left">
        <h2 className="pop-in">
          About <span>Me</span>
        </h2>

        <p className="fade-in">
          I am <b>Manimegalai</b>, a passionate Electronics and Communication
          Engineering student with a deep interest in Software Development.
          I specialize in building scalable web applications using Java and
          modern frontend technologies.
        </p>

        {/* AREA OF INTEREST BELOW ABOUT TEXT */}
        <div className="edu-card pop-in area-of-interest">
          <h4>💡 Area of Interest</h4>
          <p>
            <span className="highlight">Front-End Developer</span>, UI/UX Design, 
            React.js, JavaScript, HTML, CSS
          </p>
        </div>
      </div>

      <div className="about-right">
        <h3 className="pop-in">🎓 Education</h3>

        <div className="edu-card slide-in">
          <h4>Bachelor of Engineering – ECE</h4>
          <p>Bannari Amman Institute of Technology</p>
          <span>2023 – 2027</span>
          <p>CGPA: 8.04 / 10</p>
        </div>

        <div className="edu-card slide-in">
          <h4>HSC</h4>
          <p>Sri Rajarajeshwari Matric Hr Sec School</p>
          <p>computer-Maths: 95.5%</p>
        </div>
      </div>
    </section>
  );
};

export default About;
