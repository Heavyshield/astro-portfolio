import ServicesCard from "./ServicesCard";

export default function Services(props) {
  return (
    <section className="ftco-section section-pt20" id="services-section">
      <div className="container">
        <div className="row justify-content-center py-5 mt-5">
          <div className="col-md-12 heading-section text-center ftco-animate">
            <h1 className="big big-2">
              {props?.services[0]?.data?.behindTitle}
            </h1>
            <h2 className="mb-4">{props?.services[0]?.data?.frontTitle}</h2>
            <p>{props?.services[0]?.data?.line}</p>
          </div>
        </div>
        <div className="row">
          {props?.servicesCard?.map((item, index) => {
            return <ServicesCard key={index} item={item} index={index} />;
          })}
        </div>
      </div>
    </section>
  );
}
