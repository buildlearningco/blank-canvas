import { drawings, type Drawing } from "@/content/drawings";
import { capTests, fillIns } from "@/content/site";

import { Status } from "./shared";

function Plate({
  drawing,
  name,
  className,
}: {
  drawing: Drawing;
  name: string;
  className: string;
}) {
  const { w, h } = drawing;
  return (
    <figure className={`plate ${className}`}>
      <svg
        viewBox={`-9 -2 ${w + 11} ${h + 12}`}
        role="img"
        aria-label={`${name}, ${w.toFixed(1)} by ${h.toFixed(1)} millimetres`}
      >
        <path className="plate-inhaler" d={drawing.inhaler} />
        <path className="plate-cap" d={drawing.cap} />
        <g className="plate-size">
          <path
            d={`M0 ${h + 3}v3M${w} ${h + 3}v3M0 ${h + 4.5}H${w}M-3 0h-3M-3 ${h}h-3M-4.5 0V${h}`}
          />
          <text x={w / 2} y={h + 9.2} textAnchor="middle">
            {w.toFixed(1)}
          </text>
          <text transform={`translate(-6 ${h / 2}) rotate(-90)`} textAnchor="middle">
            {h.toFixed(1)}
          </text>
        </g>
      </svg>
      <figcaption>{name}</figcaption>
    </figure>
  );
}

export function Testing() {
  return (
    <section id="testing" className="testing">
      <div className="wrap">
        <div className="section-head">
          <h2>What the cap must prove first</h2>
          <Status state="building">Testing has not finished</Status>
        </div>

        <div className="plates">
          <Plate
            drawing={drawings.front}
            name="Back view on the dummy inhaler"
            className="plate-front"
          />
          <Plate drawing={drawings.side} name="Side view" className="plate-side" />
          <Plate drawing={drawings.top} name="The cap from above" className="plate-top" />
          <p className="note">
            Drawn from the Rev B4 computer model. Sizes in millimetres, including screw heads.
          </p>
        </div>

        {fillIns.capPhoto && (
          <figure className="wide-photo">
            <img src={fillIns.capPhoto.src} alt={fillIns.capPhoto.alt} loading="lazy" />
            <figcaption className="note">{fillIns.capPhoto.caption}</figcaption>
          </figure>
        )}

        <table className="tests">
          <caption>Six tests, with today’s results</caption>
          <thead>
            <tr>
              <th scope="col">It must</th>
              <th scope="col">To pass</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {capTests.map((test) => (
              <tr key={test.must}>
                <th scope="row">{test.must}</th>
                <td>{test.target}</td>
                <td data-state={test.state}>{test.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="testing-rule">
          We test on a rig with dummy or empty inhalers, never with medicine. If a test fails, we
          will publish that here and change the design.
        </p>
      </div>
    </section>
  );
}
