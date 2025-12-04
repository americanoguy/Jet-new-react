import { heroData, secondPart } from "../mock/data";
import "./mainpart.css";

const MainPart = () => {
  return (
   <>
    <div className="hero">
      <div className="hero-left">
        <button className="tag">{heroData.tag}</button>

        <h1>
          {heroData.title} <span>{heroData.titleBlue}</span>
        </h1>

        <p>{heroData.desc1}</p>
        <p>{heroData.desc2}</p>

        <button className="course-btn">{heroData.button}</button>
      </div>

      <div className="hero-right">
        <div className="hero-img-wrapper">
          <img src={heroData.img} alt="hero" />
        </div>
      </div>
    </div>
     <div className="secondpart">
        <h2>{secondPart.title}</h2>
        <p>{secondPart.text}</p>
        <div className="courses">
            <div className="card frontend">
                <h3>{secondPart.frontend.title}</h3>
                <p>{secondPart.frontend.desf}</p>
                <p>{secondPart.frontend.lessf}</p>
                <p>{secondPart.frontend.duration}</p>
                <img src="https://jetacademy.az/_next/image?url=http%3A%2F%2Fapi.jetacademy.az%2Fuploads%2Fcourses%2Fcourse-1760545683562-508439884.png&w=384&q=75" alt="fe" />
            </div>
            <div className="card fullstack">
                <h3>{secondPart.fullstack.title}</h3>
                <p>{secondPart.fullstack.desfs}</p>
                <p>{secondPart.fullstack.lessfs}</p>
                <p>{secondPart.fullstack.durations}</p>
                <img src="https://jetacademy.az/_next/image?url=http%3A%2F%2Fapi.jetacademy.az%2Fuploads%2Fcourses%2Fcourse-1760618171165-140788681.png&w=128&q=75" alt="fs" />
            </div>
            <div className="card pythonback">
                <h3>{secondPart.pythonback.title}</h3>
                <p>{secondPart.pythonback.despys}</p>
                <p>{secondPart.pythonback.lesspys}</p>
                <p>{secondPart.pythonback.durationpys}</p>
                <img src="https://jetacademy.az/_next/image?url=http%3A%2F%2Fapi.jetacademy.az%2Fuploads%2Fcourses%2Fcourse-1760594859174-754653745.png&w=3840&q=75" alt="pyb" />
            </div>
            <div className="card javaback">
                <h3>{secondPart.javaback.title}</h3>
                <p>{secondPart.javaback.desjava}</p>
                <p>{secondPart.javaback.lessjava}</p>
                <p>{secondPart.javaback.durationjava}</p>
                <img src="https://jetacademy.az/_next/image?url=http%3A%2F%2Fapi.new.jetacademy.az%2Fuploads%2Fcourses%2Fcourse-1758868463938-270611678.png&w=128&q=75" alt="javaback" />
            </div>
            <div className="card helpdesk">
                <h3>{secondPart.IThelpdesk.title}</h3>
                <p>{secondPart.IThelpdesk.desit}</p>  
                <p>{secondPart.IThelpdesk.lesit}</p>
                <p>{secondPart.IThelpdesk.durationit}</p>
                <img src="https://jetacademy.az/_next/image?url=http%3A%2F%2Fapi.new.jetacademy.az%2Fuploads%2Fcourses%2Fcourse-1758868549987-502515622.png&w=128&q=75" alt="helpdesk" />
            </div>
            <div className="card cybersecurity">
                <h3>{secondPart.cybersecurity.title}</h3>
                <p>{secondPart.cybersecurity.descyber}</p>
                <p>{secondPart.cybersecurity.lesscyber}</p>
                <p>{secondPart.cybersecurity.durationcyber}</p>
                <img src="https://jetacademy.az/_next/image?url=http%3A%2F%2Fapi.new.jetacademy.az%2Fuploads%2Fcourses%2Fcourse-1758868708960-720547973.png&w=128&q=75" alt="cyber" />
            </div>
            <div className="card office">
                <h3>{secondPart.microsoftoffice.title}</h3>
                <p>{secondPart.microsoftoffice.desmicrosoft}</p>
                <p>{secondPart.microsoftoffice.lessmicrosoft}</p>
                <p>{secondPart.microsoftoffice.durationmicrosoft}</p>
                <img src="https://jetacademy.az/_next/image?url=http%3A%2F%2Fapi.new.jetacademy.az%2Fuploads%2Fcourses%2Fcourse-1758868749253-778721332.png&w=128&q=75" alt="office" />
            </div>
            <div className="card compskills">
                <h3>{secondPart.compskills.title}</h3>
                <p>{secondPart.compskills.descomp}</p>
                <p>{secondPart.compskills.lesscomp}</p>
                <p>{secondPart.compskills.durationcomp}</p>
                <img src="https://jetacademy.az/_next/image?url=http%3A%2F%2Fapi.new.jetacademy.az%2Fuploads%2Fcourses%2Fcourse-1758869687758-914516161.png&w=128&q=75" alt="compskills" />
            </div>
            <div className="card english">
                <h3>{secondPart.english.title}</h3>
                <p>{secondPart.english.deseng}</p>
                <p>{secondPart.english.lesseng}</p>
                <p>{secondPart.english.durationeng}</p>
                <img src="https://jetacademy.az/_next/image?url=http%3A%2F%2Fapi.jetacademy.az%2Fuploads%2Fcourses%2Fcourse-1761551486004-148128740.png&w=128&q=75" alt="english" />
            </div>
        </div>
      </div>
   </>

  );
};

export default MainPart;
