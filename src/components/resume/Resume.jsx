import ResumeEduCard from "./ResumeEduCard";
import ResumeExpCard from "./ResumeExpCard";

export default function Resume(props) {
  return (
    <section className="ftco-section ftco-no-pb section-pt20" id="resume-section">
      <div className="container">
        <div className="row justify-content-center pb-5">
          <div className="col-md-10 heading-section text-center ftco-animate">
            <h1 className="big big-2">{props?.resume[0]?.data?.behindTitle}</h1>
            <h2 className="mb-4">{props?.resume[0]?.data?.frontTitle}</h2>
            <p>{props?.resume[0]?.data?.line}</p>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6">
            {props?.resumeEducation?.map((item, index) => {
              return <ResumeEduCard key={index} item={item} index={index} />;
            })}
          </div>
          <div className="col-md-6">
            {props?.resumeExperience?.map((item, index) => {
              return <ResumeExpCard key={index} item={item} index={index} />;
            })}
          </div>
        </div>
        <div className="row justify-content-center mt-5">
          <div className="col-md-6 text-center ftco-animate">
            <p>
              <a
                href={props?.personalInfo[0]?.data?.resume}
                className="btn btn-primary py-4 px-5"
                download
              >
                Download CV
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
