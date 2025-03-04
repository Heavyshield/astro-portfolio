export default function ResumeExpCard({ item, index }) {
  return (
    <div className="resume-wrap ftco-animate" key={index}>
      <span className="date">{item?.data?.year}</span>
      <h2>{item?.data?.role}</h2>
      <span className="position">{item?.data?.company}</span>
      <p className="mt-4">{item?.data?.bio}</p>
    </div>
  );
}
