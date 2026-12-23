import { EDUCATION } from "../constants";
import Timeline from "./Timeline";

const Education = () => (
  <section className="sec" id="education">
    <div className="shell">
      <p className="eyebrow">Where I studied</p>
      <h2>Education.</h2>
      <Timeline items={EDUCATION} />
    </div>
  </section>
);

export default Education;
