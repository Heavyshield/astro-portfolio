import ProjectCard from "./ProjectCard";

export default function Projects(props) {
  let even = "col-md-4";
  let odd = "col-md-8";
  return (
    <section className="ftco-section ftco-project" id="projects-section">
      <div className="container">
        <div className="row justify-content-center pb-5">
          <div className="col-md-12 heading-section text-center ftco-animate">
            <h1 className="big big-2">
              {props?.projects[0]?.data?.behindTitle}
            </h1>
            <h2 className="mb-4">{props?.projects[0]?.data?.frontTitle}</h2>
            <p>{props?.projects[0]?.data?.line}</p>
          </div>
        </div>
        <div className="row">
          {props?.projectsCard?.map((item, index) => {
            if (index !== 0) {
              if (index % 2 === 0) {
                let old = { even: even, odd: odd };
                even = old.odd;
                odd = old.even;
              }
            }
            return (
              <ProjectCard
                key={index}
                item={item}
                index={index}
                even={even}
                odd={odd}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
