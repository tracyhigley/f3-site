import Link from 'next/link';
import FormattedText from './FormattedText';
import ShareLinkButton from './ShareLinkButton';

function Section({ label, text }) {
  if (!text) return null;
  return (
    <div className="section">
      <h3>{label}</h3>
      <FormattedText text={text} />
    </div>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  return `${month}-${day}-${year}`;
}

// Strips a trailing "(Real Name)" so only the F3 nickname shows.
function nickname(name) {
  if (!name) return name;
  return name.replace(/\s*\([^)]*\)\s*$/, '');
}

export default function RecapCard({ recap: r, peopleMap, editable = false }) {
  const paxNames = (r.pax_ids || []).map((id) => peopleMap[id]).filter(Boolean);

  return (
    <article className="card">
      <div className="card-header-row">
        <h2>
          <Link href={`/backblast/${r.id}`} className="card-title-link">
            {r.title}
          </Link>
        </h2>
        <div className="card-actions">
          <ShareLinkButton path={`/backblast/${r.id}`} title={r.title} />
          {editable && (
            <Link href={`/edit/${r.id}`} className="edit-link">
              Edit
            </Link>
          )}
        </div>
      </div>
      <p className="meta">
        {formatDate(r.date)}
        <span className="meta-dot">•</span>
        Q <span className="q-badge">{nickname(peopleMap[r.q_id]) || 'Unknown'}</span>
      </p>

      {r.photo_url && (
        <Link href={`/backblast/${r.id}`}>
          <img className="photo" src={r.photo_url} alt={r.title} />
        </Link>
      )}

      <p className="pax-label">PAX</p>
      <div className="pax-list">
        {paxNames.length > 0 ? (
          paxNames.map((name, i) => (
            <span className="pax-pill" key={`${name}-${i}`}>{nickname(name)}</span>
          ))
        ) : (
          <span className="pax-pill">—</span>
        )}
      </div>

      {r.fngs && (
        <p>
          <strong>FNGs:</strong> {r.fngs}
        </p>
      )}

      {r.intro && <FormattedText text={r.intro} className="intro-text" />}
      <h3 className="beatdown-heading">Beatdown</h3>
      <Section label="Warm-a-Rama" text={r.warmup} />
      <Section label="The Thang" text={r.thang} />
      <Section label="Mary" text={r.mary} />
      <Section label="Announcements" text={r.announcements} />
      <Section label="COT" text={r.cot} />
    </article>
  );
}
