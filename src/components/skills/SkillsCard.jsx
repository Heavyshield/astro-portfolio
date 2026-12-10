export default function SkillsCard({ item, index }) {
  return (
    <div className="col-md-6 animate-box" key={index}>
      <div className="progress-wrap ftco-animate">
        <h3>{item?.data?.skillName}</h3>
        <p>{item?.data?.items}</p>
      </div>
    </div>
  );
}
