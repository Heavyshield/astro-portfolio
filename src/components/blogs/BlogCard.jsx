export default function BlogCard({ item, index }) {
  return (
    <div className="col-md-4 d-flex ftco-animate" key={index}>
      <div className="blog-entry justify-content-end">
        <a
          href={item?.data?.blogLink}
          target="_blank"
          className="block-20"
          style={{
            backgroundImage: `url(${item?.data?.backgroundImage})`,
          }}
        ></a>
        <div className="text mt-3 float-right d-block">
          <div className="d-flex align-items-center mb-3 meta">
            <p className="mb-0">
              <span className="mr-2">{item?.data?.date}</span>
              <a href="#" className="mr-2">
                {item?.data?.person}
              </a>
              <a href="#" className="meta-chat">
                <span className="icon-chat"></span>
                {item?.data?.chatCount}
              </a>
            </p>
          </div>
          <h3 className="heading">
            <a href={item?.data?.blogLink} target="_blank">
              {item?.data?.title}
            </a>
          </h3>
          <p style={{ whiteSpace: 'pre-wrap' }}>{item?.data?.text}</p>
        </div>
      </div>
    </div>
  );
}
