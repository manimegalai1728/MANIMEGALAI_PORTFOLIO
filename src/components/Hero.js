import "./Hero.css";
import profile from "../assets/profile.jpg";

const Hero = () => {

  const handleViewProjects = () => {
    const section = document.getElementById("projects");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero" id="home">

      {/* background glow */}
      <div className="bg-circle pink"></div>
      <div className="bg-circle blue"></div>

      {/* GLASS LAYER CARD */}
      <div className="hero-glass">

        <div className="hero-wrapper">

          {/* LEFT */}
          <div className="hero-left">
            <div className="hero-img pop-float">
              <img src={profile} alt="profile" />
            </div>

            <div className="profile-buttons fade-in">

              {/* DOWNLOAD RESUME */}
              <a
                href="/resume.pdf"
                download
                className="btn-outline"
              >
                Download Resume
              </a>

              {/* VIEW PROJECTS */}
              <button
                className="btn-fill"
                onClick={handleViewProjects}
              >
                View Projects
              </button>

            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-text">
            <h1 className="pop-in">Hello, It's Me</h1>
            <h1 className="slide-in"><span>Manimegalai</span></h1>
            <h2 className="slide-in">Java & Full Stack Developer</h2>

            <p className="fade-in">
              An ECE student with a passion for coding. I build scalable web applications
              bridging the gap between hardware logic and software efficiency.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
