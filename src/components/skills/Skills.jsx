import SkillsCard from "./SkillsCard";

export default function Skills(props) {
  return (
    <section className="ftco-section" id="skills-section">
      <div className="container">
        <div className="row justify-content-center pb-5">
          <div className="col-md-12 heading-section text-center ftco-animate">
            <h1 className="big big-2">{props?.skills[0]?.data?.behindTitle}</h1>
            <h2 className="mb-4">{props?.skills[0]?.data?.frontTitle}</h2>
            <p>{props?.skills[0]?.data?.line}</p>
          </div>
        </div>
        <div className="row">
          {props?.skillsCard?.map((item, index) => {
            return <SkillsCard key={index} item={item} index={index} />;
          })}
        </div>
      </div>
    </section>
  );
}
