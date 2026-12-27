import { fillIns } from "@/content/site";

export function Team() {
  const { teamPhoto, videoEmbedUrl, contactEmail } = fillIns;
  return (
    <section id="team" className="team">
      <div className="wrap">
        <h2>We grew up playing sport with a friend who often had to sit out.</h2>
        <p className="lead">
          He has asthma. He wasn’t taking his preventer as prescribed, and nobody knew how often he
          used his inhalers, not even his doctor.
        </p>
        {teamPhoto && (
          <img className="team-photo" src={teamPhoto} alt="Ming and Stanley" loading="lazy" />
        )}
        <ul className="people">
          <li>
            <h3>Ming</h3>
            <p>
              Team member
              <br />
              UWCSEA East, Singapore
            </p>
          </li>
          <li>
            <h3>Stanley</h3>
            <p>
              Team member
              <br />
              UWCSEA East, Singapore
            </p>
          </li>
          <li>
            <h3>Ash</h3>
            <p>Mentor</p>
          </li>
        </ul>
        {contactEmail && (
          <p className="team-contact">
            <a href={`mailto:${contactEmail}`}>Email the team</a>
          </p>
        )}
        {videoEmbedUrl && (
          <iframe
            className="video"
            src={videoEmbedUrl}
            title="Aerythm innovation video"
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
          />
        )}
      </div>
    </section>
  );
}
