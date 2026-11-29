import { useState } from 'react';

const phases = [
  {
    label: 'Undergraduate',
    timing: 'Years 1–4',
    accent: '#d5f77b',
    intro: 'Start with the science of human movement. Choose a PE teacher preparation track early if you want to teach in public schools.',
    sections: [
      {
        title: 'Movement science',
        items: [
          ['Anatomy and exercise physiology', 'Learn how muscles, joints and the cardiovascular and respiratory systems respond to activity. Set aside extra time for anatomy lab and the transition from memorizing structures to explaining how systems work together.'],
          ['Biomechanics and motor learning', 'Use forces and joint motion to explain movement. Study how practice and feedback affect skill learning, and use statistics to interpret results from unfamiliar tasks.'],
          ['Lab skills and measurement', 'Collect repeat trials with tools such as a heart-rate monitor or cycle ergometer. Plot the results, record conditions and units, and explain what variation means for the participant.'],
        ],
      },
      {
        title: 'PE and fieldwork',
        items: [
          ['Teacher preparation and student teaching', 'Look for a state-approved PE track with teaching methods, assessment and supervised school placements. An exercise science track alone leaves teacher preparation to complete separately.'],
          ['Inclusive PE and adapted activity', 'Plan a lesson around a grade-level learning goal. Change equipment, space or rules so more students can participate, and check state requirements for specialist adapted PE assignments.'],
          ['Try a setting before you commit', 'Observe a PE teacher, join an exercise lab or look for a supervised coaching or clinical placement. Look for programs such as Exercise is Medicine On Campus or an undergraduate research opportunity.'],
        ],
      },
    ],
  },
  {
    label: "Master’s",
    timing: 'After the bachelor’s',
    accent: '#ffc496',
    intro: 'Some paths start after a bachelor’s. Choose graduate school for a specific outcome, such as research training, teaching licensure or supervised clinical practice.',
    sections: [
      {
        title: 'Graduate options',
        items: [
          ['Research MS', 'A thesis in biomechanics, motor control or exercise physiology builds experience designing studies and analyzing data. Compare thesis and non-thesis options and ask what equipment and supervision each offers.'],
          ['Applied and clinical exercise physiology', 'Ask programs about hands-on placements with medically complex patients. A qualifying master’s plus 600 clinical hours is one ACSM-CEP route. The qualifying bachelor’s route requires 1,200 hours. Check ACSM’s program eligibility rules for graduates from August 15, 2027.'],
          ['Initial PE licensure after college', 'Choose a program that explicitly leads to the credential and includes supervised student teaching. A graduate degree in physical activity or an advanced degree for already licensed teachers serves a different purpose.'],
        ],
      },
      {
        title: 'Professional routes',
        items: [
          ['Athletic training and physical therapy', 'Athletic training requires an accredited professional master’s and the BOC exam, plus applicable state requirements. PT requires a separate professional doctorate (DPT) and state licensure. Check prerequisites while planning your bachelor’s.'],
          ['Strength and conditioning', 'Use team placements to build supervised coaching experience. NSCA currently requires a bachelor’s and CPR/AED for CSCS exam eligibility. Its published 2030 rule requires a bachelor’s from a CASCE-accredited program for U.S. candidates.'],
          ['Funding and placement costs', 'Compare tuition, fees and placement travel against the written funding offer. Research programs may offer competitive teaching and research assistantships. Ask each professional program about aid and placement availability.'],
        ],
      },
    ],
  },
  {
    label: 'PhD / Research',
    timing: 'Advanced study',
    accent: '#bdbaff',
    intro: 'A research doctorate prepares you to investigate movement, exercise and how people learn physical skills.',
    sections: [
      {
        title: 'Doctoral training',
        items: [
          ['Advisor, examinations and dissertation', 'Choose an advisor whose research questions and methods fit yours. UW–Milwaukee expects about four to five years for full-time students, including coursework, exams and an original dissertation.'],
          ['Funding and university teaching', 'Ask about the duration of funding, summer support and teaching load. University careers can include postdoctoral or fixed-term teaching appointments before faculty hiring.'],
        ],
      },
      {
        title: 'Research and tools',
        items: [
          ['Biomechanics and motor control', 'Study gait, balance or how people learn new movements. Use force plates or lab motion capture as a reference when testing smartphone pose estimates for a new population or task.'],
          ['Exercise testing and remote programs', 'Study exercise response or adherence using tools such as metabolic carts, ECG and wearables. Use R or Python for reproducible analysis and check whether a sensor measures the outcome you care about.'],
          ['PE pedagogy and AI', 'Study how adaptations or feedback affect participation in real classes. Generative AI can draft a lesson variation or rubric for review. Teachers still assess whether it fits the class and keep identifiable student data in approved tools.'],
        ],
      },
    ],
  },
];

const careers = [
  {
    path: 'School Physical Education', icon: '📋', accent: '#d5f77b',
    roles: ['Student teacher', 'PE teacher', 'Lead PE teacher'],
    reality: 'Public schools typically require supervised preparation and a state credential. Hiring and pay vary by district. Use your teaching portfolio to show how you assess progress and include students with different abilities.',
    salary: '$48,780–$107,600', benchmark: 'High school teachers across subjects (proxy)',
  },
  {
    path: 'Exercise Physiology & Cardiac Rehab', icon: '🫀', accent: '#ffc496',
    roles: ['Exercise specialist', 'Exercise physiologist', 'Clinical exercise physiologist'],
    reality: 'A relevant bachelor’s is typical for entry. Clinical roles may ask for supervised hours and certification. With 1,400 projected annual openings nationwide, look for employers around the places you can work.',
    salary: '$42,760–$80,560', benchmark: 'Exercise physiologists',
  },
  {
    path: 'Athletic Training', icon: '🩹', accent: '#bdbaff',
    roles: ['Athletic training student', 'Athletic trainer', 'Head athletic trainer'],
    reality: 'Enter through a CAATE-accredited professional master’s, the BOC exam and applicable state requirements. Work includes injury evaluation and emergency coverage. Team roles can involve evenings, weekends and travel.',
    salary: '$48,180–$88,760', benchmark: 'Athletic trainers',
  },
  {
    path: 'Physical Therapy', icon: '🚶', accent: '#92e4dd',
    roles: ['PT aide', 'Physical therapist', 'Senior physical therapist'],
    reality: 'Aide work can help you assess the setting. To practice as a PT, complete a DPT and obtain a state license. Check program prerequisites, tuition and placement costs before applying.',
    salary: '$77,140–$135,140', benchmark: 'Physical therapists',
  },
  {
    path: 'Strength & Conditioning', icon: '🏋️', accent: '#d5f77b',
    roles: ['Coaching intern', 'Strength coach', 'Head strength coach'],
    reality: 'Build supervised coaching experience and check CSCS eligibility before choosing a program. Look beyond elite teams when exploring roles. National coaching wages cover a wider set of jobs.',
    salary: '$28,790–$98,860', benchmark: 'Coaches and scouts (proxy)',
  },
  {
    path: 'Fitness & Community Programs', icon: '🤝', accent: '#ffc496',
    roles: ['Group instructor', 'Personal trainer', 'Fitness program coordinator'],
    reality: 'Employers often prefer certifications suited to their clients. Early roles can involve part-time hours, evenings and retaining clients. Program coordination adds scheduling and staff responsibilities.',
    salary: '$28,800–$83,100', benchmark: 'Fitness trainers and instructors',
  },
  {
    path: 'University Teaching & Research', icon: '🔬', accent: '#bdbaff',
    roles: ['Research assistant', 'Postdoc', 'Assistant professor', 'Professor'],
    reality: 'A doctorate is typical for faculty roles. Build publications and teaching experience for a competitive search. Faculty pay excludes research-only and trainee appointments.',
    salary: '$44,900–$134,890', benchmark: 'Postsecondary recreation and fitness studies teachers',
  },
];

const styles = `
  .kin-roadmap {
    color-scheme: dark;
    color: #f3f6fb;
    background: #101c2a;
    max-width: 1100px;
    margin: 0 auto;
    border: 1px solid #3b4f61;
    border-radius: 18px;
    overflow: hidden;
    font: 1rem/1.6 'Trebuchet MS', sans-serif;
  }
  .kin-roadmap .kin-header {
    padding: clamp(24px, 6vw, 64px);
    background:
      repeating-radial-gradient(ellipse at 100% 100%, transparent 0 18px, #d5f77b45 19px 20px, transparent 21px 38px)
        right bottom / min(34%, 300px) 100% no-repeat,
      #172a3c;
    border-bottom: 4px solid #d5f77b;
  }
  .kin-roadmap .kin-header h1 {
    max-width: 16ch;
    margin: 0 0 12px;
    color: #f7facf;
    font: 800 clamp(2rem, 6vw, 4.75rem)/1 'Bahnschrift', 'Trebuchet MS', sans-serif;
    letter-spacing: -.04em;
  }
  .kin-roadmap .kin-header p { max-width: 42ch; margin: 0; color: #dbe9f5; }
  .kin-roadmap .kin-content { padding: clamp(14px, 4vw, 36px); }
  .kin-roadmap .kin-nav { display: flex; gap: 8px; overflow-x: auto; padding: 4px 4px 10px; }
  .kin-roadmap button {
    color: inherit;
    font: inherit;
    text-align: left;
    background: #1b2b3d;
    border: 1px solid #476077;
    border-radius: 8px;
    cursor: pointer;
    min-height: 44px;
    padding: 8px 12px;
  }
  .kin-roadmap button:focus-visible { outline: 2px solid #f3f6fb; outline-offset: 2px; }
  .kin-roadmap .kin-nav button { flex-shrink: 0; font-weight: 700; }
  .kin-roadmap .kin-nav button[aria-pressed="true"] { background: var(--kin-accent); color: #101c2a; border-color: var(--kin-accent); }
  .kin-roadmap .kin-nav small { display: block; font-weight: 400; }
  .kin-roadmap .kin-intro { max-width: 67ch; margin: 14px 0 16px; }
  .kin-roadmap .kin-items { display: grid; gap: 8px; }
  .kin-roadmap .kin-item { background: #1b2b3d; border-radius: 8px; }
  .kin-roadmap .kin-item button { display: flex; justify-content: space-between; gap: 12px; width: 100%; font-weight: 700; }
  .kin-roadmap .kin-item p, .kin-roadmap .kin-details { margin: 0; padding: 12px; }
  .kin-roadmap .kin-grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); align-items: start; }
  .kin-roadmap .kin-card { background: #1b2b3d; border: 1px solid #476077; border-radius: 8px; }
  .kin-roadmap .kin-card button { display: flex; justify-content: space-between; gap: 8px; width: 100%; color: var(--kin-accent); border: 0; font-weight: 700; }
  .kin-roadmap .kin-roles { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0 12px 12px; }
  .kin-roadmap .kin-roles li { color: #e1eef8; background: #101c2a; border-radius: 4px; padding: 2px 7px; font-size: .82rem; }
  .kin-roadmap .kin-details { border-top: 1px solid #476077; }
  .kin-roadmap .kin-details p { margin: 0 0 12px; }
  .kin-roadmap .kin-details strong { display: block; color: var(--kin-accent); font-size: 1.2rem; }
  .kin-roadmap .kin-details small, .kin-roadmap .kin-hint { color: #c3d6e6; }
  .kin-roadmap .kin-hint { margin: 16px 0 0; font-size: .85rem; }
  @media (max-width: 540px) {
    .kin-roadmap .kin-header { background-size: 86px 45%, auto; }
  }
`;

export default function KinesiologyRoadmap({ summary }) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const phase = phases[phaseIndex];
  const tabs = [...phases, { label: 'Career Paths', accent: '#92e4dd' }];
  const toggle = index => setExpanded(current => current === index ? null : index);

  return (
    <section className="kin-roadmap" style={{ '--kin-accent': tabs[phaseIndex].accent }}>
      <style>{styles}</style>
      <header className="kin-header">
        <h1>Kinesiology &amp; Physical Education</h1>
        <p>Study human movement and explore how to teach, test, train and support it.</p>
      </header>
      {summary}
      <div className="kin-content">
        <nav className="kin-nav" aria-label="Roadmap stages">
          {tabs.map(({ label, timing }, index) => (
            <button key={label} type="button" aria-pressed={phaseIndex === index} onClick={() => {
              setPhaseIndex(index);
              setSectionIndex(0);
              setExpanded(null);
            }}>
              {label}
              {timing && <small>{timing}</small>}
            </button>
          ))}
        </nav>
        {phase ? (
          <>
            <p className="kin-intro">{phase.intro}</p>
            <nav className="kin-nav" aria-label={`${phase.label} topics`}>
              {phase.sections.map(({ title }, index) => (
                <button key={title} type="button" aria-pressed={sectionIndex === index} onClick={() => {
                  setSectionIndex(index);
                  setExpanded(null);
                }}>
                  {title}
                </button>
              ))}
            </nav>
            <div className="kin-items">
              {phase.sections[sectionIndex].items.map(([name, detail], index) => (
                <div className="kin-item" key={name}>
                  <button type="button" aria-expanded={expanded === index} onClick={() => toggle(index)}>
                    {name}<span aria-hidden="true">{expanded === index ? '−' : '+'}</span>
                  </button>
                  {expanded === index && <p>{detail}</p>}
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="kin-intro">U.S. annual wages show May 2025 BLS 10th–90th percentiles for the occupation named on each card.</p>
            <div className="kin-grid">
              {careers.map(({ path, icon, accent, roles, reality, salary, benchmark }, index) => (
                <article className="kin-card" key={path} style={{ '--kin-accent': accent }}>
                  <button type="button" aria-expanded={expanded === index} onClick={() => toggle(index)}>
                    <span><span aria-hidden="true">{icon} </span>{path}</span>
                    <span aria-hidden="true">{expanded === index ? '−' : '+'}</span>
                  </button>
                  <ul className="kin-roles">{roles.map(role => <li key={role}>{role}</li>)}</ul>
                  {expanded === index && (
                    <div className="kin-details">
                      <p>{reality}</p>
                      <strong>{salary}</strong>
                      <small>{benchmark}</small>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </>
        )}
        <p className="kin-hint">Select a topic or career to expand it.</p>
      </div>
    </section>
  );
}
