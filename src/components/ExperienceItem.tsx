export function ExperienceItem({ org, role, period, text }: {
  org: string; role: string; period: string; text: string
}) {
  const codepath = org.startsWith('CodePath')
  return (
    <article className="experience-item">
      <div className="experience-identity">
        <div className="experience-logo">
          <img src={`${import.meta.env.BASE_URL}organizations/${codepath ? 'codepath.png' : 'optimal.svg'}`} alt="" loading="lazy" />
        </div>
        <div>
          <h3>{org}</h3>
          <p className="experience-role">{role}</p>
          <span className="experience-period">{period}</span>
        </div>
      </div>
      <p className="experience-text">{text}</p>
    </article>
  )
}
