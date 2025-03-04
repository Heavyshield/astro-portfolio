import "./Home.css"

export default function Home(props) {
  return (
    <section id="home-section" className="hero">
      <div className="home-slider owl-carousel">
        <div className="slider-item">
          <div className="overlay"></div>
          <div className="container">
            <div
              className="row d-md-flex no-gutters slider-text align-items-end justify-content-end"
              data-scrollax-parent="true"
            >
              <div
                className="one-third js-fullheight order-md-last img"
                // style="background-image:url(images/bg_1.png);"
                style={{
                  backgroundImage: `url(${props?.personalInfo[0]?.data?.selfImg1})`,
                }}
              >
                <div className="overlay"></div>
              </div>
              <div
                className="one-forth d-flex align-items-center ftco-animate"
                data-scrollax=" properties: { translateY: '70%' }"
              >
                <div className="text">
                  <span className="subheading">Hello!</span>
                  <h1 className="mb-4 mt-3">
                    I'm <span>{props?.personalInfo[0]?.data?.name}</span>
                  </h1>
                  <h2 className="mb-4">
                    A FinOps / {props?.personalInfo[0]?.data?.role}
                  </h2>
                  <p>
                    <a
                      href={props?.personalInfo[0]?.data?.hireLink}
                      target="_blank"
                      className="btn btn-primary py-3 px-4"
                    >
                      Hire me
                    </a>{" "}
                    &nbsp;
                    <a
                      href={props?.personalInfo[0]?.data?.workLink}
                      target="_blank"
                      className="btn btn-white btn-outline-white py-3 px-4"
                    >
                      My works
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="slider-item">
          <div className="overlay"></div>
          <div className="container">
            <div
              className="row d-flex no-gutters slider-text align-items-end justify-content-end"
              data-scrollax-parent="true"
            >
              <div
                className="one-third js-fullheight order-md-last img"
                // style="background-image:url(images/bg_2.png);"
                style={{
                  backgroundImage: `url(${props?.personalInfo[0]?.data?.selfImg2})`,
                }}
              >
                <div className="overlay"></div>
              </div>
              <div
                className="one-forth d-flex align-items-center ftco-animate"
                data-scrollax=" properties: { translateY: '70%' }"
              >
                <div className="text">
                  <span className="subheading">Hello!</span>
                  <h1 className="mb-4 mt-3">
                    I'm a <span>{props?.personalInfo[0]?.data?.role}</span>{" "}
                    based in {props?.personalInfo[0]?.data?.city}
                  </h1>
                  <p>
                    <a
                      href={props?.personalInfo[0]?.data?.hireLink}
                      target="_blank"
                      className="btn btn-primary py-3 px-4"
                    >
                      Hire me
                    </a>
                    &nbsp;
                    <a
                      href={props?.personalInfo[0]?.data?.workLink}
                      target="_blank"
                      className="btn btn-white btn-outline-white py-3 px-4"
                    >
                      My works
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
