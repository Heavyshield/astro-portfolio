import BlogCard from "./BlogCard";

export default function Blogs(props) {
  return (
    <section className="ftco-section" id="blog-section">
      <div className="container">
        <div className="row justify-content-center mb-5 pb-5">
          <div className="col-md-7 heading-section text-center ftco-animate">
            <h1 className="big big-2">{props?.blogs[0]?.data?.behindTitle}</h1>
            <h2 className="mb-4">{props?.blogs[0]?.data?.frontTitle}</h2>
            <p>{props?.blogs[0]?.data?.line}</p>
          </div>
        </div>
        <div className="row d-flex">
          {props?.blogsCard?.slice().reverse().map((item, index) => {
            return <BlogCard key={index} item={item} index={index} />;
          })}
        </div>
      </div>
    </section>
  );
}
