export function Research() {
  return (
    <section className="section shell research" id="research">
      <div className="section-heading">
        <h2>Research interests</h2>
      </div>
      <div className="research-grid">
        <div>
          <p className="large-copy">
            How can an intelligent system learn enough about its environment to
            imagine what comes next?
          </p>
          <p>
            That question connects my interests in world models, reinforcement
            learning, and embodied AI. I explore these ideas through
            implementation: learning representations, predicting dynamics, and
            testing how those predictions inform decisions.
          </p>
          <p>
            Currently, I’m reimplementing Ha &amp; Schmidhuber’s{' '}
            <a href="https://arxiv.org/abs/1803.10122" target="_blank" rel="noreferrer">
              World Models (2018)
            </a>{' '}
            from scratch, starting with the VAE and progressing toward learned
            dynamics and a controller.
          </p>
          <a
            className="inline-link"
            href="https://github.com/bhargav-chataut/world_model_2018"
            target="_blank"
            rel="noreferrer"
          >
            View implementation
          </a>
        </div>
        <div
          className="research-diagram"
          aria-label="Learning cycle: observation, prediction, action, and learning"
        >
          <svg
            viewBox="0 0 560 300"
            role="img"
            aria-label="An animated loop connects observation, prediction, action, and learning"
          >
            <path
              className="cycle-path"
              d="M115 80H445Q485 80 485 150T445 220H115Q75 220 75 150T115 80Z"
            />
            <circle className="cycle-particle" r="4">
              <animateMotion
                dur="9s"
                repeatCount="indefinite"
                path="M115 80H445Q485 80 485 150T445 220H115Q75 220 75 150T115 80Z"
              />
            </circle>
            <g>
              <rect x="86" y="57" width="140" height="46" />
              <text x="156" y="85">
                OBSERVATION
              </text>
              <rect x="332" y="57" width="140" height="46" />
              <text x="402" y="85">
                PREDICTION
              </text>
              <rect x="332" y="197" width="140" height="46" />
              <text x="402" y="225">
                ACTION
              </text>
              <rect x="86" y="197" width="140" height="46" />
              <text x="156" y="225">
                LEARNING
              </text>
            </g>
          </svg>
          <p className="mini-label">A conceptual learning loop</p>
        </div>
      </div>
    </section>
  )
}
