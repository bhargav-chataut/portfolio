import { useEffect, useRef } from 'react'
import { X, GraduationCap, Code2, UsersRound } from 'lucide-react'
import { trapDialogFocus } from './dialogFocus'

const tools = ['Python', 'PyTorch', 'scikit-learn', 'FastAPI', 'React', 'TypeScript', 'SQL', 'Docker', 'Azure', 'Streamlit', 'OpenCV', 'Git']

export function AboutDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = overflow
      previous?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog ref={dialog} className="profile-dialog" aria-labelledby="about-title"
      onKeyDown={trapDialogFocus}
      onCancel={(event) => { event.preventDefault(); onClose() }}>
      <header className="profile-dialog-header">
        <div className="profile-dialog-identity">
          <img src={`${import.meta.env.BASE_URL}portrait/bhargav-chataut.jpg`} alt="" />
          <div><h2 id="about-title">A little more about me</h2><p>Bhargav Chataut · AI/ML Engineer</p></div>
        </div>
        <button className="theme-toggle" onClick={onClose} aria-label="Close about me"><X size={19} /></button>
      </header>
      <div className="profile-dialog-body">
        <p>I’m a Computer Science student at the University of Southern Mississippi focused on machine learning, world models, and software engineering. I’m especially interested in how intelligent systems learn useful representations of the world and how those ideas translate into working systems.</p>
        <p>I learn best by implementing ideas from first principles, testing them carefully, and documenting what I learn. My work spans deep learning, retrieval systems, computer vision, and full stack software, with an increasing focus on world model research and embodied AI.</p>
        <div className="profile-facts">
          <div><GraduationCap size={20} /><div><h3>Education</h3><p>Computer Science<br />University of Southern Mississippi</p></div></div>
          <div><UsersRound size={20} /><div><h3>On campus</h3><p>F.L.I.G.H.T. Ambassador<br />Badminton Club Treasurer</p></div></div>
        </div>
        <section className="profile-tools">
          <h3><Code2 size={19} /> Tools I work with</h3>
          <div className="profile-skills">{tools.map(skill => <span key={skill}>{skill}</span>)}</div>
        </section>
      </div>
    </dialog>
  )
}
