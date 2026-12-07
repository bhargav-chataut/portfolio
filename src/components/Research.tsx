import { ArrowUpRight, FlaskConical, Play } from 'lucide-react'

export function Research({ onOpenLab }: { onOpenLab: () => void }) {
  return (
    <section className="section shell research" id="research">
      <div className="section-heading">
        <h2>Research interests</h2>
      </div>
      <div className="research-grid research-direct">
        <div className="research-copy">
          <h3>World models, reinforcement learning, and embodied AI</h3>
          <p>
            I am interested in learning representations of environments,
            predicting their dynamics, and using those predictions for planning
            and decision making in autonomous agents.
          </p>
          <p>
            I’m currently reimplementing Ha &amp; Schmidhuber’s{' '}
            <a href="https://arxiv.org/abs/1803.10122" target="_blank" rel="noreferrer">
              World Models (2018)
            </a>{' '}
            from scratch, with a working VAE and ongoing work toward the dynamics
            model and controller.
          </p>
          <a className="inline-link" href="https://github.com/bhargav-chataut/world_model_2018" target="_blank" rel="noreferrer">
            View implementation <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="quick-lab-card">
          <div className="quick-lab-top"><FlaskConical size={19} /><span>Quick Lab</span></div>
          <div className="quick-lab-visual" aria-hidden="true">
            <svg viewBox="0 0 320 100" fill="none">
              <path d="M0 25H320M0 50H320M0 75H320" stroke="currentColor" opacity=".09" />
              <path d="M0 70Q30 45 60 62T120 48T180 60T240 32T320 39" stroke="currentColor" strokeDasharray="3 5" opacity=".5"/>
              <g fill="currentColor" opacity=".22"><rect x="80" width="18" height="35" rx="3"/><rect x="80" y="82" width="18" height="18" rx="3"/><rect x="186" width="18" height="17" rx="3"/><rect x="186" y="64" width="18" height="36" rx="3"/><rect x="280" width="18" height="32" rx="3"/><rect x="280" y="79" width="18" height="21" rx="3"/></g>
              <circle cx="48" cy="59" r="7" fill="currentColor" />
            </svg>
          </div>
          <h3>Learning arcade</h3>
          <p>Play a simple game, train a Q-learning agent, and watch its performance improve through trial and error.</p>
          <button type="button" className="primary-btn quick-lab-button" onClick={onOpenLab}><Play size={15} /> Open Quick Lab</button>
        </div>
      </div>
    </section>
  )
}
