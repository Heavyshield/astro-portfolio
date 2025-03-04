export default function About(props) {
  return (
    <section
      className="ftco-about img ftco-section ftco-no-pb section-pt section-pb20"
      id="about-section"
    >
      <div className="container">
        <div className="row d-flex">
          <div className="col-md-6 col-lg-5 d-flex">
            <div className="img-about img d-flex align-items-stretch">
              <div className="overlay"></div>
              <div
                className="img d-flex align-self-stretch align-items-center"
                // style="background-image:url(images/bg_1.png);"
                style={{
                  backgroundImage: `url(${props?.personalInfo[0]?.data?.selfImg1})`,
                }}
              ></div>
            </div>
          </div>
          <div className="col-md-6 col-lg-7 pl-lg-5 pb-5 section-pb20">
            <div className="row justify-content-start pb-3">
              <div className="col-md-12 heading-section ftco-animate">
                <h1 className="big behindText">
                  {props?.personalInfo[0]?.data?.behindTitle}
                </h1>
                <h2 className="mb-4 frontText">
                  {props?.personalInfo[0]?.data?.frontTitle}
                </h2>
                <p className="frontText">{props?.personalInfo[0]?.data?.line}</p>
                <ul className="about-info mt-4 px-md-0 px-2">
                  <li className="d-flex">
                    <span>Name:</span>
                    <span>{props?.personalInfo[0]?.data?.name}</span>
                  </li>
                  <li className="d-flex">
                    <span>Date of birth:</span>
                    <span>{props?.personalInfo[0]?.data?.dob}</span>
                  </li>
                  <li className="d-flex">
                    <span>Address:</span>
                    <span>{props?.personalInfo[0]?.data?.address}</span>
                  </li>
                  <li className="d-flex">
                    <span>Zip code:</span>{" "}
                    <span>{props?.personalInfo[0]?.data?.zip}</span>
                  </li>
                  <li className="d-flex">
                    <span>Email:</span>
                    <span>{props?.personalInfo[0]?.data?.email}</span>
                  </li>
                  <li className="d-flex">
                    <span>Phone:</span>
                    <span>{props?.personalInfo[0]?.data?.phone}</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="counter-wrap ftco-animate d-flex mt-md-3 justify-content-center justify-content-sm-start">
              <div className="text">
                <p className="mb-4">
                  <span
                    className="number"
                    data-number={props?.personalInfo[0]?.data?.completeCertification}
                  >
                    0
                  </span>
                  &nbsp;
                  <span>Certifications</span>
                </p>
                <p className="frontText">
                  <a
                        href={props?.personalInfo[0]?.data?.certificationLink}
                        target="_blank"
                        className="btn btn-primary py-3 px-4"
                      >
                        See certifications
                      </a>{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}