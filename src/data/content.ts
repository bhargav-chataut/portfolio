import type { Project } from '../components/ProjectCard'

// Curated order and local, source-verified imagery are intentional.
// Repository sync may supplement links, but never replaces this presentation.
export const projects: Project[] = [
  {
    name: 'Pong — World Model Lab',
    repo: 'Pong',
    blurb: 'Compared six reinforcement learning and planning policies in controlled Pong experiments across 100 training seeds and 1,600 held-out attempts per policy. With 48 observed moves, imagined practice caught 182 balls versus 127 with replay; learned MPC caught 77.8%, rising to 82.0% with one targeted boundary-practice round.',
    href: 'https://github.com/WorldModelLab/Pong',
    live: 'https://worldmodellab.github.io/Pong/',
    image: 'https://worldmodellab.github.io/Pong/media/replay.gif',
    imageAlt: 'Original synchronized Pong replay comparing six policies on the same ball trajectory',
    caption: 'Original six-policy replay · World Model Lab',
    status: 'Completed December 2026. Reproducible benchmarks, recorded replays and interactive results.',
  },
  {
    name: 'World Models',
    repo: 'world_model_2018',
    blurb:
      'Completed independent adaptation of Ha & Schmidhuber’s World Models (2018). Benchmarked VAE/MDN-RNN forecasts and learned-memory control on 12 held-out CarRacing tracks: 406.1 vs. 226.2 mean return with vision alone, and 40% lower ten-step latent error than persistence on moving drives.',
    href: 'https://github.com/bhargav-chataut/world_model_2018',
    image: 'projects/world-models-reconstructions.png',
    imageAlt:
      'Eight original CarRacing frames and their VAE reconstructions from the World Models repository',
    caption: 'CarRacing observations and VAE reconstructions',
    secondaryImage: 'projects/world-models-latent-space.jpg',
    secondaryAlt:
      'PCA visualization of the VAE’s learned latent representations',
    secondaryCaption: 'Learned latent space, projected with PCA',
    status:
      'Completed December 2026. Published checkpoints, source data, evaluation protocol and limitations.',
  },
  {
    name: 'PortPower AI',
    repo: 'PortPowerAI',
    blurb:
      'An AI-assisted maritime decision platform exploring ways to reduce energy costs and emissions. The prototype compares fleet electrification and charging schedules using explicit, simulated planning assumptions.',
    href: 'https://github.com/bhargav-chataut/PortPowerAI',
    live: 'https://port-power-ai-nu.vercel.app',
    image: 'projects/portpower-demo.png',
    imageAlt:
      'PortPower AI’s original offline demo with a port layout, charging controls, and simulated energy estimates',
    caption: 'Original offline demo · simulated port scenario',
  },
  {
    name: 'Tacit',
    repo: 'tacit',
    blurb:
      'Blink-powered communication for ICU patients. This assistive communication prototype combines computer vision, AI-assisted responses, a scanning keyboard, and voice synthesis.',
    href: 'https://github.com/bhargav-chataut/tacit',
    demo: 'https://www.youtube.com/watch?v=S2FhpCqxrm8',
    image: 'projects/tacit-interface.jpg',
    imageAlt:
      'Tacit’s six-option patient communication board, including Pain, Water, Position, Bathroom, Something Else, and Keyboard',
    caption: 'Patient communication board · repository screenshot',
  },
  {
    name: 'Movie Summary GPT',
    repo: 'movie_summary_GPT',
    blurb:
      'A custom NanoGPT model trained on the CMU Movie Summary Corpus, generating plot summaries inside an interactive movie-night conversation.',
    href: 'https://github.com/bhargav-chataut/movie_summary_GPT',
    demo: 'https://www.youtube.com/watch?v=9wqO9jli4SI',
    image: 'projects/movie-summary-preview.png',
    imageAlt:
      'A frame from the repository’s Movie Night Conversation demo showing a generated plot summary',
    caption: 'Frame from the original demo recording',
  },
  {
    name: 'BullyBarrier',
    repo: 'BullyBarrier',
    blurb:
      'A machine learning pipeline for classifying social media posts related to self-harm and abuse, with TF-IDF, logistic regression, and analysis of false positives and false negatives.',
    href: 'https://github.com/bhargav-chataut/BullyBarrier',
    image: 'projects/bullybarrier-evaluation.svg',
    imageAlt:
      'BullyBarrier’s original logistic regression classification report and confusion matrix',
    caption: 'Classification report and confusion matrix',
  },
  {
    name: 'EU Energy Transition Analyzer',
    repo: 'ev2030-RAG',
    blurb:
      'Grounded RAG over EU energy policy documents, combining hybrid retrieval, cross-encoder reranking, and Eurostat fact-checking.',
    href: 'https://github.com/bhargav-chataut/ev2030-RAG',
    live: 'https://ev2030-rag.streamlit.app/',
    image: 'projects/eu-energy-interface.jpg',
    imageAlt:
      'EU Energy Transition Analyzer’s original Streamlit interface with policy questions and grounded answers',
    caption: 'Policy retrieval and fact-checking interface',
  },
]

export const writing = [
  {
    title: 'Europe’s 2030 Energy Gamble: How the EU Is Rewiring Its Economy',
    meta: 'Energy systems · data · policy',
    href: 'https://medium.com/@bhargavchataut101',
  },
  {
    title: 'RAG_101: Part 2 - Deep Dive into Retrieval',
    meta: 'Dense search · BM25 · hybrid retrieval',
    href: 'https://medium.com/@bhargavchataut101',
  },
  {
    title: 'RAG_101: Part 1 - Intricacies of Chunking',
    meta: 'Chunking · context · RAG foundations',
    href: 'https://medium.com/@bhargavchataut101',
  },
]

export const experience = [
  {
    org: 'Independent Research',
    role: 'World Models Researcher',
    period: '2026 - Present',
    text: 'Design and evaluate experiments in predictive representation learning and embodied AI. Completed a CarRacing world-model study and a controlled World Model Lab Pong benchmark comparing model-free RL, model-based RL, and learned planning; published experimental results and reproducible code.',
  },
  {
    org: 'University of Southern Mississippi',
    role: 'Incoming Undergraduate Researcher',
    period: 'Spring 2027 (planned)',
    text: 'Preparing supervised research with Dr. Zhaoxian Zhou on action-conditioned predictive models for embodied agents, with emphasis on physical dynamics, reliability, and adaptation. Formal research is planned to begin after winter break.',
  },
  {
    org: 'CodePath × Anthropic',
    role: 'AI Fellow',
    period: 'Jun 2026 - Aug 2026',
    text: 'Built AI applications with Claude and Claude Code, implemented vectorless RAG, and fine-tuned an LLM with QLoRA while applying responsible AI practices.',
  },
  {
    org: 'Optimal Answers LLC',
    role: 'Software Engineering Intern',
    period: 'Feb 2026 - May 2026',
    text: 'Worked on decision-optimization models for procurement, product mix, and production scheduling; integrated workflows with APIs, databases, Azure, and vision-language components.',
  },
]
