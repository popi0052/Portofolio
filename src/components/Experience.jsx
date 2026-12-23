import { JOBS } from "../constants";
import Timeline from "./Timeline";

const Experience = () => (
  <section className="sec" id="experience">
    <div className="shell">
      <p className="eyebrow">What I have done so far</p>
      <h2>Work experience.</h2>
      <Timeline items={JOBS} />
    </div>
  </section>
);

export default Experience;
