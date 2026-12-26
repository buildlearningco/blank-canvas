import { fillIns, ideas } from "@/content/site";

export function Story() {
  const { surveyResponses, surveyFinding, pilotDosesLogged, pilotFinding, quote } = fillIns;
  return (
    <section className="story">
      <div className="wrap">
        <h2>We changed our minds three times.</h2>
        <ol className="ideas">
          {ideas.map((idea) => (
            <li key={idea.name} data-fate={idea.fate}>
              <h3>{idea.name}</h3>
              <p>
                <strong>{idea.fate}.</strong> {idea.why}
              </p>
            </li>
          ))}
        </ol>

        <div className="asked">
          <h3>Who we have learned from so far</h3>
          <ul>
            <li>
              <strong>A hospital doctor and a teenager with asthma</strong>, in interviews.
            </li>
            <li>
              <strong>
                {surveyResponses ? `${surveyResponses} people` : "Teenagers"} in Singapore and China
              </strong>
              , in a survey.{surveyFinding && ` ${surveyFinding}`}
            </li>
            <li>
              <strong>Two people piloting the app</strong> on their own inhalers.
              {pilotDosesLogged && ` ${pilotDosesLogged} doses logged so far.`}
              {pilotFinding && ` ${pilotFinding}`}
            </li>
          </ul>
          {quote && (
            <blockquote>
              <p>{quote.text}</p>
              <footer>{quote.who}</footer>
            </blockquote>
          )}
          <p className="note">This is early and small. It is not clinical evidence.</p>
        </div>
      </div>
    </section>
  );
}
