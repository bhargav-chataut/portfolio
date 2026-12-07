import { GraduationCap, Code2, UsersRound, Heart } from 'lucide-react'

const tools = ['Python', 'PyTorch', 'scikit-learn', 'FastAPI', 'React', 'TypeScript', 'SQL', 'Docker', 'Azure', 'Streamlit', 'OpenCV', 'Git']
const hobbies = ['Chess', 'Basketball', 'Football', 'Trading', 'Poker', 'Anime']

export function AboutDetails() {
  return (
    <div className="landing-facts">
      <section className="landing-fact">
        <h3><GraduationCap size={19} aria-hidden="true" /> Education</h3>
        <p className="fact-primary">Computer Science</p>
        <p>University of Southern Mississippi</p>
      </section>
      <section className="landing-fact">
        <h3><UsersRound size={19} aria-hidden="true" /> On campus</h3>
        <p>F.L.I.G.H.T. Ambassador</p>
        <p>Badminton Club Treasurer</p>
      </section>
      <section className="landing-fact">
        <h3><Code2 size={19} aria-hidden="true" /> Tools</h3>
        <div className="landing-tags">{tools.map(tool => <span key={tool}>{tool}</span>)}</div>
      </section>
      <section className="landing-fact">
        <h3><Heart size={19} aria-hidden="true" /> Hobbies</h3>
        <div className="landing-tags">{hobbies.map(hobby => <span key={hobby}>{hobby}</span>)}</div>
      </section>
    </div>
  )
}
