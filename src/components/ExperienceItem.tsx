import { GraduationCap } from 'lucide-react'

export function ExperienceItem({ org, role, period, text }: {
  org: string; role: string; period: string; text: string
}) {
  const codepath = org.startsWith('CodePath')
  const optimal = org === 'Optimal Answers LLC'
  const usm = org === 'University of Southern Mississippi'
  return (
    <article className="experience-item">
      <div className="experience-identity">
        <div className="experience-logo">
          {usm ? (
            <img src="https://www.usm.edu/university-communications/files/univ_v_123pc.png" alt="" loading="lazy" />
          ) : codepath || optimal ? (
            <img src={`${import.meta.env.BASE_URL}organizations/${codepath ? 'codepath.png' : 'optimal.svg'}`} alt="" loading="lazy" />
          ) : <GraduationCap size={24} aria-hidden="true" />}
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
