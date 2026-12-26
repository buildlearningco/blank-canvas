import { plan } from "@/content/site";

import { Source, Status } from "./shared";

export function Impact() {
  return (
    <section id="impact" className="impact">
      <div className="wrap">
        <p className="impact-figure">
          <strong>About 120,000</strong>
          <span>
            young people in Singapore have asthma. That is our estimate:{" "}
            <Source id="asthma-children">one in five</Source> of the{" "}
            <Source id="population">615,040 residents aged 5 to 19</Source>.
          </span>
        </p>

        <div className="impact-grid">
          <div>
            <h2>Start with teenagers, then their families</h2>
            <p>
              Teenagers who use a preventer every day come first, because they are taking over their
              own care. Parents of younger children come next. After Singapore, we want to take it
              to China.
            </p>
            <p>
              Childhood asthma costs Singapore about{" "}
              <Source id="cost">SGD 0.35 billion a year</Source>. We have not shown that Aerythm
              changes that. A larger pilot is how we would begin to find out.
            </p>
          </div>
          <dl className="prices">
            <div>
              <dt>App</dt>
              <dd>Free</dd>
            </div>
            <div>
              <dt>Cap, target price</dt>
              <dd>SGD 40</dd>
            </div>
            <div>
              <dt>Clinics and schools</dt>
              <dd>Yearly licence, price not set</dd>
            </div>
          </dl>
        </div>

        <div className="plan">
          <div className="section-head">
            <h2>What happens next</h2>
            <Status state="planned">Planned, dates may move</Status>
          </div>
          <ol>
            {plan.map((step) => (
              <li key={step.what}>
                <span>{step.when}</span>
                <h3>{step.what}</h3>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
