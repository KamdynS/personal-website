import Link from 'next/link';
import { formatDate, getPosts } from '@/lib/posts';
import { site } from '@/lib/site';

type Role = {
  company: string;
  role: string;
  years: string;
  bullets?: string[];
};

const experience: Role[] = [
  {
    company: 'Subsplash',
    role: 'Software Development Engineer II (Backend + AI Innovation)',
    years: '2025–now',
    bullets: [
      'Designed the inference pipeline for a backfill that transcribed 6.99 million videos, about 5.4 million hours of audio, in 8 days with a 0.07% error rate.',
      'Replaced a per-job Kubernetes design with warm GPU workers on SQS, fed from Postgres by a Go service, so model weights loaded once per pod instead of once per video.',
      'Ran NVIDIA Parakeet and Silero VAD on 21 GPU nodes with three MPS pods each, overlapping preprocessing with ASR to keep GPUs at 92% average utilization.',
      'Raised per-GPU speed from 24× to about 1,340× real time with VAD chunking, dynamic batching and pipelining, while cutting word error rate from 2.52% to 0.64% and peak VRAM from 23 GB to 6.6 GB.',
      'Brought the estimated cost to about $31K, against about $1.95M for AWS Transcribe.',
      'Built semantic retrieval over video transcripts with PostgreSQL and pgvector, partitioned by tenant.',
      'Designed the architecture for a prelaunch AI assistant with an MCP tool layer over existing APIs and user permissions, and set technical direction for the six engineers building it.',
    ],
  },
  {
    company: 'AgentPress',
    role: 'AI Engineer',
    years: '2024–2025',
    bullets: [
      'Built a platform that turns full-length sermon videos into short clips for TikTok and Reels.',
      'Rearchitected the clip-generation server from a single daemon into an event-driven Kubernetes workflow on AWS SQS, for 4× throughput and 30% faster processing.',
      'Built the AI pipeline: Whisper for transcription, Claude to find the strongest moments, and YOLO to track the speaker and crop to vertical video.',
      'Used evals of models and prompts to improve clip relevance and accuracy.',
      'Managed infrastructure and CI/CD with Terraform and Kubernetes, and shipped features across the backend and frontend.',
    ],
  },
  {
    company: 'Preloved Guru',
    role: 'Head of Engineering',
    years: '2024–2025',
    bullets: [
      'Designed the MVP for an early-stage startup: a matching algorithm connecting users to vintage clothing, computer vision pipelines that match images to inventory, and a swipe-style web app.',
    ],
  },
  {
    company: 'CultureX',
    role: 'Software Engineer',
    years: '2024',
    bullets: [
      'Data engineering on NLP pipelines that classify unstructured text: pipeline optimization, cleaning, preprocessing and visualization.',
      'Polars notebooks for ad-hoc data requests, and backend Lambdas serving data to customers in real time.',
    ],
  },
  {
    company: 'Boston College',
    role: 'Graduate Technology Consultant',
    years: '2023–2024',
    bullets: [
      'Supported more than 600 staff and faculty, maintained about 200 computers, and helped move departments onto JAMF.',
    ],
  },
  {
    company: 'Rose Debate Institute',
    role: 'Teacher',
    years: '2022–2023',
    bullets: [
      'Taught classical speech and debate to classes of 10–25 students, and helped run tournaments of more than 250 people each semester.',
    ],
  },
  {
    company: 'Wonder Event Rentals',
    role: 'Operations Team Lead',
    years: '2020–2022',
    bullets: [
      'Led a team of 15 handling about 25 events a week, with a 4.98/5 average rating across more than 130 reviews.',
    ],
  },
];

const education = [
  { school: 'Boston College', degree: 'M.A., Political Science and Government', years: '2024' },
  { school: 'Hillsdale College', degree: 'B.A., Politics and Political Theory', years: '2022' },
];

export default function HomePage() {
  const posts = getPosts();

  return (
    <main className="page">
      <header>
        <h1>Kamdyn Shaeffer</h1>
        <p>
          I&apos;m a software engineer in Boston. I build backend and AI systems at
          Subsplash, and I&apos;m most interested in LLM inference, developer tools,
          Rust, and Linux.
        </p>
        <p>
          My degrees are in political science. Quantitative methods led me to NLP, and
          NLP led me to AI Engineering.
        </p>
        <ul className="links">
          <li><a href={site.github}>GitHub</a></li>
          <li><a href={site.linkedin}>LinkedIn</a></li>
          <li><a href={`mailto:${site.email}`}>Email</a></li>
          {posts.length > 0 && <li><a href="/feed.xml">RSS</a></li>}
        </ul>
      </header>

      {posts.length > 0 && (
        <section aria-labelledby="writing">
          <h2 id="writing">Writing</h2>
          {posts.map((post) => (
            <article className="item" key={post.slug}>
              <h3><Link href={`/writing/${post.slug}`}>{post.title}</Link></h3>
              {post.description && <p>{post.description}</p>}
              <p className="muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.draft && ', draft'}
              </p>
            </article>
          ))}
        </section>
      )}

      <section aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <ul className="roles">
          {experience.map(({ company, role, years, bullets }) => (
            <li key={company}>
              <span className="years">{years}</span>
              <div>
                <strong>{company}</strong>
                <span className="role">{role}</span>
                {bullets && (
                  <ul className="bullets">
                    {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education">
        <h2 id="education">Education</h2>
        <ul className="roles">
          {education.map(({ school, degree, years }) => (
            <li key={school}>
              <span className="years">{years}</span>
              <div>
                <strong>{school}</strong>
                <span className="role">{degree}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="projects">
        <h2 id="projects">Projects</h2>

        <article className="item">
          <h3><a href="https://github.com/KamdynS/vLLM-oxide">vLLM-oxide</a></h3>
          <p>
            An LLM serving engine in Rust, modeled on vLLM and still early. So far it has
            a CPU forward pass for Llama 3.2. Hand-written CUDA kernels and continuous
            batching come next.
          </p>
        </article>

        <article className="item">
          <h3><a href="https://github.com/KamdynS/Absolem">Absolem</a></h3>
          <p>
            A terminal tool, also in Rust, that shows the shape of a change before you
            review it: which types, functions, and fields moved between two git refs.
            It reads Go and Rust.
          </p>
        </article>
      </section>

      <section aria-labelledby="otherwise">
        <h2 id="otherwise">Otherwise</h2>
        <p>
          I play a lot of golf, and I read philosophy and fantasy. The series I&apos;m on
          now is <cite>Red Rising</cite>.
        </p>
      </section>
    </main>
  );
}
