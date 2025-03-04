export default function Footer(props) {
  // console.log(props?.footer[0]?.data);

  return (
    <footer className="ftco-footer ftco-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">
                {props?.footer[0]?.data?.aboutTitle}
              </h2>
              <p>{props?.footer[0]?.data?.aboutLine}</p>
              <ul className="ftco-footer-social list-unstyled float-md-left float-lft mt-5">
                {props?.footer[0]?.data?.aboutSocialLinks?.map(
                  (item, index) => {
                    return (
                      <li className="ftco-animate" key={index}>
                        <a href={item?.link} target="_blank">
                          <span className={item?.icon}></span>
                        </a>
                      </li>
                    );
                  }
                )}
              </ul>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4 ml-md-4">
              <h2 className="ftco-heading-2">
                {props?.footer[0]?.data?.linkTitle}
              </h2>
              <ul className="list-unstyled">
                {props?.footer[0]?.data?.pageLinks?.map((item, index) => {
                  return (
                    <li key={index} >
                      <a href={item?.link}>
                        <span className="icon-long-arrow-right mr-2"></span>
                        {item?.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">
                {props?.footer[0]?.data?.servicesTitle}
              </h2>
              <ul className="list-unstyled">
                {props?.footer[0]?.data?.servicesLinks?.map((item, index) => {
                  return (
                    <li>
                      <a href={item?.link} target="_blank">
                        <span className="icon-long-arrow-right mr-2"></span>
                        {item?.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">
                {props?.footer[0]?.data?.haveAQuestionsTitle}
              </h2>
              <div className="block-23 mb-3">
                <ul>
                  <li>
                    <span className="icon icon-map-marker"></span>
                    <span className="text">
                      {props?.footer[0]?.data?.address}
                    </span>
                  </li>
                  <li>
                    <a href="#">
                      <span className="icon icon-phone"></span>
                      <span className="text">
                        {props?.footer[0]?.data?.phone}
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <span className="icon icon-envelope"></span>
                      <span className="text">
                        {props?.footer[0]?.data?.email}
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12 text-center">
            <p>
              Copyright &copy;{" "}
              <script> document.write(new Date().getFullYear());</script> All
              rights reserved | This website is made with{" "}
              <i className="icon-heart color-danger" aria-hidden="true"></i> by{" "}
              <a href={props?.footer[0]?.data?.madeByLink} target="_blank">
                {props?.footer[0]?.data?.madeBy}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
