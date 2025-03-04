import CounterCard from "./CounterCard";

export default function Counter(props) {
  return (
    <section
      className="ftco-section ftco-no-pt ftco-no-pb ftco-counter img"
      id="section-counter"
      style={{zIndex:1}}
    >
      <div className="container">
        <div className="row d-md-flex align-items-center">
          {props?.counter?.map((item, index) => {
            return <CounterCard key={index} item={item} index={index} />;
          })}
        </div>
      </div>
    </section>
  );
}
