import rich from "./rich";

// One card per entry: the jobs in Experience, the degree in Education.
const Timeline = ({ items }) => (
  <div className="tl">
    {items.map(({ title, place, when, bullets }) => (
      <article className="job" key={place}>
        <div className="job-head">
          <h3>{title}</h3>
          <span className="co">{place}</span>
          <span className="when">{when}</span>
        </div>
        <ul>
          {bullets.map((b) => (
            <li key={b}>{rich(b)}</li>
          ))}
        </ul>
      </article>
    ))}
  </div>
);

export default Timeline;
