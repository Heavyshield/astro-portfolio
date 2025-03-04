export default function ProjectCard({ item, index, even, odd }) {
  return (
    <div className={`${index % 2 === 0 ? even : odd}`} key={index}>
      <div
        className="project img ftco-animate d-flex justify-content-center align-items-center"
        style={{
          backgroundImage: `url(${item?.data?.backgroundImage})`,
        }}
      >
        <div className="overlay"></div>
        <div className="text text-center p-4">
          <h3>
            <a href={item?.data?.projectLink} target="_blank">
              {item?.data?.text}
            </a>
          </h3>
          <span>{item?.data?.title}</span>
        </div>
      </div>
    </div>
  );
}
