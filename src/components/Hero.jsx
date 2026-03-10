import BlurText from "./BlurText";
import "./Hero.css";

const Hero = () => {
  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };

  return (
    <section className="hero">
      <div className="content">
        <h1 className="title">
          <BlurText
            text="MOUAD"
            delay={100}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="title-line highlight-green"
            as="div"
          />
          <BlurText
            text="ISLAOUINE"
            delay={100}
            animateBy="words"
            direction="top"
            className="title-line highlight-orange"
            as="div"
          />
        </h1>
        <BlurText
          text="DATA SCIENTEST, FRONT-END DEVELOPER & 3D UI DESIGNER."
          delay={50}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="subtitle"
        />
        <div className="cta-buttons">
          <a href="#work" className="btn btn-primary">View Work</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
      </div>
      <div className="gradient-orb orb-1"></div>
      <div className="gradient-orb orb-2"></div>
      <div className="gradient-orb orb-3"></div>
    </section>
  );
};

export default Hero;
