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
            I completed an independent adaptation of Ha &amp; Schmidhuber’s{' '}
            <a href="https://arxiv.org/abs/1803.10122" target="_blank" rel="noreferrer">
              World Models (2018)
            </a>{' '}
            using CarRacing-v3. The study compares learned forecasts and control
            baselines on 12 held-out tracks, including where prediction fails
            to capture action-dependent dynamics.
          </p>
          <p>
            My next direction is reliable physical intelligence: understanding
            when learned predictions are useful for decisions and when agents
            need new observations to adapt.
          </p>
          <p>
            At World Model Lab, my Pong benchmark compares six policies under
            controlled practice budgets, including replay, imagined experience,
            and model predictive control. With 48 observed moves, imagination
            yielded 55 additional catches over replay across 1,600 attempts.
          </p>
          <a className="inline-link" href="https://worldmodellab.github.io/Pong/" target="_blank" rel="noreferrer">
            Explore the Pong experiment <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="quick-lab-card">
          <div className="quick-lab-top"><FlaskConical size={19} /><span>Quick Lab</span></div>
          <div className="quick-lab-visual" aria-hidden="true">
            <svg viewBox="0 0 320 120" fill="none">
              <rect width="320" height="120" rx="6" fill="#14202a"/>
              {Array.from({length:8},(_,i)=><path key={i} d={`M${i*40} 0V120`} stroke="#91a5b9" opacity=".13"/>)}
              {[30,60,90].map(y=><path key={y} d={`M0 ${y}H320`} stroke="#91a5b9" opacity=".13"/>)}
              <path d="M48 87Q104 84 145 45T275 28" stroke="#35c7a0" strokeWidth="2.5"/>
              <path d="M48 87Q109 84 158 57T275 50" stroke="#a5a4fc" strokeWidth="2" strokeDasharray="5 4"/>
              <circle cx="48" cy="87" r="5" fill="#f2f0eb"/><circle cx="275" cy="28" r="4" fill="#35c7a0"/><circle cx="275" cy="50" r="4" fill="#a5a4fc"/>
            </svg>
          </div>
          <h3>World model playground</h3>
          <p>Drive a virtual rover, train its dynamics model, and compare real and imagined worlds side by side.</p>
          <button type="button" className="primary-btn quick-lab-button" onClick={onOpenLab}><Play size={15} /> Open Quick Lab</button>
        </div>
      </div>
    </section>
  )
}
