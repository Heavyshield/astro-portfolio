export default function CounterCard({ item, index }) {
  return (
    <div
      className="col-md d-flex justify-content-center counter-wrap ftco-animate"
      key={index}
    >
      <div className="block-18">
        <div className="text">
          <strong className="number" data-number={item?.data?.number}>
            0
          </strong>
          <span>{item?.data?.title}</span>
        </div>
      </div>
    </div>
  );
}
