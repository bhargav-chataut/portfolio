export function ExperienceItem({
  org,
  role,
  period,
  text,
}: {
  org: string
  role: string
  period: string
  text: string
}) {
  return (
    <article className="experience-item">
      <div>
        <div className="org-logos">
          {org.startsWith('CodePath') ? (
            <>
              <img
                src={`${import.meta.env.BASE_URL}organizations/codepath.png`}
                alt="CodePath"
              />
              <span>×</span>
              <img
                src={`${import.meta.env.BASE_URL}organizations/anthropic.svg`}
                alt="Anthropic"
              />
            </>
          ) : (
            <img
              className="optimal-logo"
              src={`${import.meta.env.BASE_URL}organizations/optimal.svg`}
              alt="Optimal Answers"
            />
          )}
        </div>
        <h3>{org}</h3>
        <p className="experience-role">{role}</p>
      </div>
      <p className="experience-text">{text}</p>
      <span className="experience-period">{period}</span>
    </article>
  )
}
