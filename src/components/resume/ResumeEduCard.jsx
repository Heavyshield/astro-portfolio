export default function ResumeEduCard({ item, index }) {
  return (
    <div className="resume-wrap ftco-animate" key={index}>
      <span className="date">{item?.data?.year}</span>
      <h2>{item?.data?.degree}</h2>
      <span className="position">{item?.data?.university}</span>
      <p className="mt-4">{item?.data?.bio}</p>
    </div>
  );
}
