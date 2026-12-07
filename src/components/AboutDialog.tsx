import { GraduationCap, Code2, UsersRound, Heart } from 'lucide-react'

const tools = ['Python', 'PyTorch', 'scikit-learn', 'FastAPI', 'React', 'TypeScript', 'SQL', 'Docker', 'Azure', 'Streamlit', 'OpenCV', 'Git']

export function AboutDetails() {
  return (
      <div className="about-inline-body">
        <p>I’m a Computer Science student at the University of Southern Mississippi focused on machine learning, world models, and software engineering. I’m especially interested in how intelligent systems learn useful representations of the world and how those ideas translate into working systems.</p>
        <p>I learn best by implementing ideas from first principles, testing them carefully, and documenting what I learn. My work spans deep learning, retrieval systems, computer vision, and full stack software, with an increasing focus on world model research and embodied AI.</p>
        <div className="profile-facts">
          <div><GraduationCap size={20} /><div><h3>Education</h3><p>Computer Science<br />University of Southern Mississippi</p></div></div>
          <div><UsersRound size={20} /><div><h3>On campus</h3><p>F.L.I.G.H.T. Ambassador<br />Badminton Club Treasurer</p></div></div>
        </div>
        <div className="profile-interests">
          <section className="profile-tools">
            <h3><Code2 size={19} /> Tools I work with</h3>
            <div className="profile-skills">{tools.map(skill => <span key={skill}>{skill}</span>)}</div>
          </section>
          <section className="profile-hobbies">
            <h3><Heart size={19} /> Hobbies</h3>
            <div className="profile-skills">{['Chess', 'Basketball', 'Football', 'Trading', 'Poker', 'Anime'].map(hobby => <span key={hobby}>{hobby}</span>)}</div>
          </section>
        </div>
      </div>

  )
}
