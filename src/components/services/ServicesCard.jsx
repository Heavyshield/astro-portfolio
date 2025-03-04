export default function ServicesCard({ item, index }) {
  return (
    <div className="col-md-4 text-center d-flex ftco-animate" key={index}>
      <a href={item?.data?.serviceLink} target="_blank" className="services-1">
        <span className="icon">
          <img src={item?.data?.imageUrl} width={50} alt="icons" loading="lazy" />
        </span>
        <div className="desc">
          <h3 className="mb-5">{item?.data?.serviceName}</h3>
        </div>
      </a>
    </div>
  );
}
