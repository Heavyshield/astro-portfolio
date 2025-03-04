export default function Text(props) {
  return (
    <section
      className="ftco-section ftco-hireme img margin-top"
      style={{
        backgroundImage: `url(${props?.text[0]?.data?.backgroundImage})`,
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 ftco-animate text-center hireme-content">
            <h2>
              {props?.text[0]?.data?.iam}{" "}
              <span>{props?.text[0]?.data?.available}</span>{" "}
              {props?.text[0]?.data?.freelance}
            </h2>
            <p style={{color:"white"}}>{props?.text[0]?.data?.line}</p>
            <div className="mb-0">
              <a
                href={props?.text[0]?.data?.hireLink}
                target="_blank"
                className="btn btn-primary py-3 px-5 z-50"
              >
                Hire me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
