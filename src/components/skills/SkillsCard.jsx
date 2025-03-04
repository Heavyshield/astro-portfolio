export default function SkillsCard({ item, index }) {
  return (
    <div className="col-md-6 animate-box" key={index}>
      <div className="progress-wrap ftco-animate">
        <h3>{item?.data?.skillName}</h3>
        <div className="progress">
          <div
            className="progress-bar color-1"
            role="progressbar"
            aria-valuenow={item?.data?.percentage}
            aria-valuemin="0"
            aria-valuemax="100"
            style={{ width: `${item?.data?.percentage}%` }}
          >
            <span>{item?.data?.percentage}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
