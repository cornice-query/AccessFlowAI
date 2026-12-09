'use client';

import { useMemo, useState, type ReactNode } from 'react';

type View = 'overview' | 'guided' | 'progress' | 'accessibility' | 'privacy';
type DocumentKey = 'transcript' | 'enrolment' | 'statement';
type IconName = 'overview' | 'steps' | 'progress' | 'accessibility' | 'privacy' | 'arrow' | 'spark' | 'check' | 'file' | 'shield' | 'book' | 'clock' | 'chevron' | 'back' | 'next' | 'info' | 'plus' | 'close' | 'reset' | 'help' | 'external' | 'lock' | 'menu' | 'copy' | 'alert' | 'user' | 'clipboard';

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  const paths: Record<IconName, ReactNode> = {
    overview: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></>,
    steps: <><path d="M9 6h11M9 12h11M9 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/></>,
    progress: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-7"/><path d="M16 6h3v3"/></>,
    accessibility: <><circle cx="12" cy="4.5" r="2"/><path d="M4 8.5h16M12 8.5v12M12 12l-5 5M12 12l5 5"/></>,
    privacy: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></>,
    arrow: <><path d="M4 12h15M13 6l6 6-6 6"/></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h7M8 10h7"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    chevron: <><path d="m9 18 6-6-6-6"/></>,
    back: <><path d="M20 12H5M11 6l-6 6 6 6"/></>,
    next: <><path d="M4 12h15M13 6l6 6-6 6"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    reset: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></>,
    help: <><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.2 1.8c-1.1 1-1.7 1.2-1.7 2.7M12 17h.01"/></>,
    external: <><path d="M14 3h7v7M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>,
    alert: <><path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20h15.8a2 2 0 0 0 1.7-2.5L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    clipboard: <><rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-3 0M8 10h8M8 14h8M8 18h5"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

const steps = ['Personal information', 'Required documents', 'Eligibility', 'Final review'];
const stepDetails = ['Tell us the basics', 'Keep track of what you need', 'Understand the sample criteria', 'Check everything before finishing'];
const docLabels: Record<DocumentKey, { title: string; desc: string }> = {
  transcript: { title: 'Academic transcript', desc: 'A record of your completed courses and grades.' },
  enrolment: { title: 'Proof of enrolment', desc: 'A document confirming that you are currently enrolled.' },
  statement: { title: 'Scholarship statement', desc: 'A short statement explaining your goals and interest.' },
};
const samples = [
  {
    label: 'Document requirement',
    source: 'Applicants must submit an official academic transcript issued by their current institution.',
    explanation: 'Provide an official record of your courses and grades from your school or university.',
    action: 'Check your application instructions for the accepted file format and how to obtain the official transcript.',
    conditions: 'The transcript must be official and issued by your current institution.',
    unclear: 'The source does not specify accepted file formats or how the transcript should be delivered.',
  },
  {
    label: 'Eligibility wording',
    source: 'Applicants must be enrolled in an accredited institution at the time of application.',
    explanation: 'You need to be currently enrolled at an institution that meets the programme’s accreditation requirement.',
    action: 'Confirm your current enrolment and check the programme’s official definition of an accredited institution.',
    conditions: 'Enrolment must be active at the time of application.',
    unclear: 'The source does not identify which institutions qualify. Confirm this with the scholarship provider.',
  },
  {
    label: 'Sensitive information',
    source: 'Provide the identification details requested in the secure applicant portal.',
    explanation: 'The form asks for identification details, but this sentence does not specify which details are required.',
    action: 'Before entering sensitive information, review the provider’s official privacy notice and confirm which details are necessary.',
    conditions: 'The information should be requested through the stated applicant portal.',
    unclear: 'The exact identification details and the reason they are required are not specified in this sentence.',
  },
];

export default function Home() {
  const [view, setView] = useState<View>('overview');
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [studentStatus, setStudentStatus] = useState('not-sure');
  const [academicStatus, setAcademicStatus] = useState('not-sure');
  const [documents, setDocuments] = useState<Record<DocumentKey, boolean>>({ transcript: false, enrolment: false, statement: false });
  const [completed, setCompleted] = useState([false, false, false, false]);
  const [validation, setValidation] = useState('');
  const [expandedWhy, setExpandedWhy] = useState(false);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [customInstruction, setCustomInstruction] = useState('');
  const [explained, setExplained] = useState(false);
  const [textScale, setTextScale] = useState('standard');
  const [wideReading, setWideReading] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);
  const [showReset, setShowReset] = useState(false);
  const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  const doneCount = completed.filter(Boolean).length;
  const progress = Math.round((doneCount / 4) * 100);
  const docsReady = Object.values(documents).filter(Boolean).length;
  const missingFields = [!name.trim() ? 'Full name' : '', !email.trim() ? 'Email address' : '', !course.trim() ? 'Course of study' : ''].filter(Boolean);
  const activeSample = samples[sampleIndex];
  const hasCustom = customInstruction.trim().length > 0;
  const currentInstruction = hasCustom ? customInstruction.trim() : activeSample.source;
  const guessedCustom = hasCustom && !samples.some(s => s.source.toLowerCase() === currentInstruction.toLowerCase());

  const navItems: { id: View; label: string; icon: IconName }[] = [
    { id: 'overview', label: 'Overview', icon: 'overview' },
    { id: 'guided', label: 'Guided application', icon: 'steps' },
    { id: 'progress', label: 'My progress', icon: 'progress' },
    { id: 'accessibility', label: 'Accessibility', icon: 'accessibility' },
    { id: 'privacy', label: 'Privacy & control', icon: 'privacy' },
  ];

  const goTo = (nextView: View) => {
    setView(nextView);
    setMobileNav(false);
    setNotice('');
    if (nextView === 'guided') setValidation('');
  };

  const markComplete = (index: number) => {
    if (index === 0 && (!name.trim() || !email.trim() || !course.trim())) {
      setValidation('Complete the three fields above to mark this step ready.');
      setNotice('');
      return;
    }
    if (index === 1 && docsReady === 0) {
      setValidation('Mark at least one document as ready, or continue to review the example.');
      return;
    }
    setCompleted(prev => prev.map((value, i) => i === index ? true : value));
    setValidation('');
    setNotice(index === 3 ? 'Demo complete. No application has been submitted.' : `${steps[index]} marked complete.`);
    if (index < 3) setStep(index + 1);
  };

  const resetDemo = () => {
    setStep(0);
    setName(''); setEmail(''); setCourse('');
    setStudentStatus('not-sure'); setAcademicStatus('not-sure');
    setDocuments({ transcript: false, enrolment: false, statement: false });
    setCompleted([false, false, false, false]);
    setValidation(''); setNotice('Demo data cleared. You can start again.');
    setCustomInstruction(''); setExplained(false); setSampleIndex(0);
    setShowReset(false); setView('overview');
  };

  const explanation = useMemo(() => {
    if (!hasCustom) return activeSample;
    const known = samples.find(s => s.source.toLowerCase() === currentInstruction.toLowerCase());
    if (known) return known;
    return {
      label: 'Your instruction',
      source: currentInstruction,
      explanation: 'This demo cannot reliably interpret this custom sentence. Keep the original wording visible and do not treat an automatically generated guess as authoritative.',
      action: 'Compare this wording with the original application or ask the service provider for clarification.',
      conditions: 'No conditions have been verified by this demonstration.',
      unclear: 'The meaning of this custom instruction has not been validated. Please confirm it with the service provider.',
    };
  }, [hasCustom, currentInstruction, activeSample]);

  return (
    <main className={`app-shell scale-${textScale} ${wideReading ? 'wide-reading' : ''} ${reduceMotion ? 'reduce-motion' : ''}`}>
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`} aria-label="Main navigation">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true"><span></span><span></span><span></span></div>
          <div><div className="brand-name">AccessFlow<span> AI</span></div><div className="brand-caption">ACCESS, MADE CLEAR</div></div>
          <button className="icon-button close-mobile" aria-label="Close navigation" onClick={() => setMobileNav(false)}><Icon name="close" /></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {navItems.map(item => <button key={item.id} className={`nav-item ${view === item.id ? 'active' : ''}`} onClick={() => goTo(item.id)} aria-current={view === item.id ? 'page' : undefined}><Icon name={item.icon} size={18} /><span>{item.label}</span>{item.id === 'guided' && doneCount > 0 && <span className="nav-count">{doneCount}</span>}</button>)}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-note"><div className="note-icon"><Icon name="shield" size={18} /></div><div><strong>Your pace. Your choices.</strong><p>This demo uses fictional examples and keeps you in control.</p><button onClick={() => goTo('privacy')}>Explore privacy <Icon name="arrow" size={13} /></button></div></div>
        <div className="sidebar-footer"><div className="avatar">AF</div><div className="profile-meta"><strong>Demo workspace</strong><span>Local preview</span></div><span className="online-dot" aria-label="Demo active" /></div>
      </aside>

      {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation overlay" />}

      <section className="main-column">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Icon name="menu" /></button>
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{navItems.find(i => i.id === view)?.label ?? 'Overview'}</strong></div>
          <div className="topbar-right"><span className="demo-pill"><span></span> Interactive demo</span><button className="top-help" onClick={() => goTo('accessibility')}><Icon name="help" size={17} /><span>Help & access</span></button><div className="mini-avatar">AF</div></div>
        </header>

        <div className="content-area">
          {notice && <div className={`notice-bar ${notice.includes('No application') ? 'notice-neutral' : 'notice-success'}`} role="status"><Icon name={notice.includes('No application') ? 'info' : 'check'} size={17} /><span>{notice}</span><button aria-label="Dismiss notice" onClick={() => setNotice('')}><Icon name="close" size={15} /></button></div>}

          {view === 'overview' && <>
            <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"></span> A MORE SUPPORTIVE WAY FORWARD</div><h1>Complex forms.<br /><em>Clear next steps.</em></h1><p className="welcome-copy">A calmer way to navigate digital applications. Understand what is being asked, move at your own pace, and stay in control at every step.</p><div className="hero-actions"><button className="button button-primary" onClick={() => goTo('guided')}>Try the guided demo <Icon name="arrow" size={17} /></button><button className="button button-quiet" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })}>See how it works <span className="play-icon">↓</span></button></div><div className="hero-proof"><div className="proof-icon"><Icon name="shield" size={17} /></div><span>Fictional sample data</span><span className="proof-separator">·</span><span>No real submission</span></div></div>
              <div className="hero-preview"><div className="preview-top"><div className="preview-label"><span className="preview-dot"></span> YOUR APPLICATION, MADE CLEAR</div><span className="preview-more">•••</span></div><div className="preview-title-row"><div><div className="preview-kicker">SCHOLARSHIP APPLICATION</div><h3>Let's take it one step at a time.</h3></div><div className="preview-icon"><Icon name="book" size={23} /></div></div><div className="preview-progress-header"><span>Application progress</span><strong>{progress}%</strong></div><div className="progress-track"><div style={{ width: `${progress}%` }} /></div><div className="preview-step-list">{steps.slice(0, 3).map((s, i) => <div className={`preview-step ${completed[i] ? 'preview-done' : i === step && view === 'guided' ? 'preview-current' : ''}`} key={s}><span className="preview-step-icon">{completed[i] ? <Icon name="check" size={14} /> : `0${i + 1}`}</span><span>{s}</span><span className="preview-step-status">{completed[i] ? 'Ready' : i === step && view === 'guided' ? 'In progress' : 'Up next'}</span></div>)}</div><div className="preview-bottom"><div className="preview-spark"><Icon name="spark" size={16} /></div><div><strong>Small steps still move you forward.</strong><p>You can review or change anything at any time.</p></div></div><div className="floating-note"><div className="floating-check"><Icon name="check" size={16} /></div><div><strong>One step at a time</strong><span>Guidance that stays in your hands</span></div></div></div>
            </section>

            <section className="stats-row"><div className="stat-card"><div className="stat-icon icon-blue"><Icon name="steps" size={19} /></div><div><strong>One step at a time</strong><p>Break a long form into smaller actions.</p></div></div><div className="stat-card"><div className="stat-icon icon-sage"><Icon name="book" size={19} /></div><div><strong>Clearer explanations</strong><p>Keep original instructions in view.</p></div></div><div className="stat-card"><div className="stat-icon icon-sand"><Icon name="lock" size={19} /></div><div><strong>Control stays yours</strong><p>Review, edit, or reset the demo anytime.</p></div></div></section>

            <section id="how-it-works" className="how-section"><div className="section-heading"><div><div className="eyebrow">A SIMPLE PROCESS</div><h2>Make the next step feel manageable.</h2></div><button className="text-link" onClick={() => goTo('guided')}>Explore the demo <Icon name="arrow" size={15} /></button></div><div className="process-grid">{[{num:'01',icon:'file' as IconName,title:'Choose your application',desc:'Start with a fictional scholarship application designed for this demo.'},{num:'02',icon:'spark' as IconName,title:'Understand the request',desc:'Compare the original wording with a clearer, plain-language explanation.'},{num:'03',icon:'steps' as IconName,title:'Work through each step',desc:'Keep track of details and documents without juggling the whole form at once.'},{num:'04',icon:'check' as IconName,title:'Review before finishing',desc:'See what is complete, what is missing, and what still needs clarification.'}].map(item => <div className="process-card" key={item.num}><div className="process-card-head"><span>{item.num}</span><div className="process-icon"><Icon name={item.icon} size={19} /></div></div><h3>{item.title}</h3><p>{item.desc}</p></div>)}</div></section>
            <section className="bottom-callout"><div className="callout-emblem"><Icon name="accessibility" size={25} /></div><div><div className="eyebrow">DESIGNED AROUND PEOPLE</div><h3>Support without taking over.</h3><p>Accessibility should make a process easier to navigate, while keeping choices and decisions with the person using it.</p></div><button className="button button-outline" onClick={() => goTo('accessibility')}>Explore accessibility <Icon name="arrow" size={15} /></button></section>
          </>}

          {view === 'guided' && <section className="inner-view">
            <div className="page-title-row"><div><div className="eyebrow">GUIDED APPLICATION</div><h1 className="page-heading">Scholarship application <span className="tag-demo">SAMPLE</span></h1><p className="page-subtitle">A fictional application to demonstrate clearer, more manageable steps.</p></div><button className="button button-outline button-small" onClick={() => setShowReset(true)}><Icon name="reset" size={15} /> Reset demo</button></div>
            <div className="application-meta"><div className="app-meta-left"><div className="app-file-icon"><Icon name="file" size={21} /></div><div><strong>Student Opportunity Scholarship</strong><span>Example workflow · No real submission</span></div></div><div className="app-meta-progress"><span>{doneCount} of 4 steps complete</span><strong>{progress}%</strong></div></div>
            <div className="application-progress"><div className="progress-track large"><div style={{ width: `${progress}%` }} /></div></div>
            <div className="stepper" aria-label="Application steps">{steps.map((s, i) => <button key={s} className={`stepper-item ${step === i ? 'active' : ''} ${completed[i] ? 'done' : ''}`} onClick={() => { setStep(i); setValidation(''); setNotice(''); }} aria-current={step === i ? 'step' : undefined}><span className="stepper-number">{completed[i] ? <Icon name="check" size={16} /> : `0${i + 1}`}</span><span className="stepper-text"><strong>{s}</strong><small>{stepDetails[i]}</small></span></button>)}</div>
            <div className="guided-layout"><div className="guided-main">
              {step === 0 && <div className="form-card"><div className="card-heading"><div><div className="eyebrow">STEP 01 / 04</div><h2>Let's start with the basics.</h2><p>Enter fictional details to explore how the form works. You can change them anytime.</p></div><div className="large-step-icon"><Icon name="user" size={22} /></div></div><div className="instruction-box"><div className="instruction-label"><span className="label-dot label-original"></span> ORIGINAL INSTRUCTION</div><p>Provide your personal information and current academic details as requested in the application.</p><button className="expand-button" aria-expanded={expandedWhy} onClick={() => setExpandedWhy(v => !v)}><Icon name="info" size={15} /> Why is this needed? <span>{expandedWhy ? '−' : '+'}</span></button>{expandedWhy && <div className="why-answer">This sample form uses these fields to identify an applicant and understand their course of study. In a real application, check the service provider's privacy notice for how information is used.</div>}</div><div className="explanation-box"><div className="instruction-label"><span className="label-dot label-explained"></span> EXPLAINED SIMPLY</div><p>Enter the basic information requested in each field. Check that your details are correct before continuing.</p><div className="tip-line"><Icon name="spark" size={15} /><span>Take your time. You can review everything before finishing.</span></div></div><div className="fields-grid"><div className="field-group full-field"><label htmlFor="full-name">Full name <span>Required</span></label><input id="full-name" value={name} onChange={e => { setName(e.target.value); setValidation(''); }} placeholder="e.g. Alex Morgan" autoComplete="off"/><small>Use a fictional name for this demo.</small></div><div className="field-group"><label htmlFor="email">Email address <span>Required</span></label><input id="email" type="email" value={email} onChange={e => { setEmail(e.target.value); setValidation(''); }} placeholder="alex@example.com" autoComplete="off"/><small>Use a sample email, not a real one.</small></div><div className="field-group"><label htmlFor="course">Course of study <span>Required</span></label><input id="course" value={course} onChange={e => { setCourse(e.target.value); setValidation(''); }} placeholder="e.g. Computer Science" autoComplete="off"/></div></div>{validation && <div className="validation-message" role="alert"><Icon name="alert" size={16} /> {validation}</div>}<div className="form-card-footer"><span className="required-note"><span>*</span> Required fields for this sample step</span><div className="button-row"><button className="button button-outline" disabled><Icon name="back" size={15} /> Back</button><button className="button button-primary" onClick={() => markComplete(0)}>Mark complete & continue <Icon name="arrow" size={16} /></button></div></div></div>}

              {step === 1 && <div className="form-card"><div className="card-heading"><div><div className="eyebrow">STEP 02 / 04</div><h2>Keep your documents in view.</h2><p>Use this checklist to track sample application materials. No files need to be uploaded.</p></div><div className="large-step-icon"><Icon name="file" size={22} /></div></div><div className="document-count"><span><Icon name="clipboard" size={16} /></span><div><strong>{docsReady} of 3 documents ready</strong><small>Check an item when you have it prepared.</small></div><div className="count-ring">{docsReady}/3</div></div><div className="documents-list">{(Object.keys(docLabels) as DocumentKey[]).map((key, index) => <label key={key} className={`document-item ${documents[key] ? 'document-ready' : ''}`}><input type="checkbox" checked={documents[key]} onChange={e => setDocuments(prev => ({ ...prev, [key]: e.target.checked }))}/><span className="custom-checkbox"><Icon name="check" size={14} /></span><span className="document-symbol"><Icon name="file" size={18} /></span><span className="document-info"><strong>{docLabels[key].title}</strong><small>{docLabels[key].desc}</small></span><span className={`status-chip ${documents[key] ? 'status-ready' : 'status-pending'}`}>{documents[key] ? 'Ready' : 'Not started'}</span></label>)}</div><div className="callout-note"><Icon name="info" size={17} /><p><strong>Remember:</strong> these are example requirements, not a real scholarship checklist. Always confirm actual requirements with the service provider.</p></div>{validation && <div className="validation-message" role="alert"><Icon name="alert" size={16} /> {validation}</div>}<div className="form-card-footer"><button className="button button-quiet" onClick={() => { setStep(0); setValidation(''); }}><Icon name="back" size={15} /> Previous step</button><div className="button-row"><button className="button button-outline" onClick={() => { setCompleted(prev => prev.map((v, i) => i === 1 ? false : v)); setStep(2); setValidation(''); }}>Skip for demo <Icon name="arrow" size={15} /></button><button className="button button-primary" onClick={() => markComplete(1)}>Mark complete & continue <Icon name="arrow" size={16} /></button></div></div></div>}

              {step === 2 && <div className="form-card"><div className="card-heading"><div><div className="eyebrow">STEP 03 / 04</div><h2>Understand the sample criteria.</h2><p>These example conditions show how important requirements can be made easier to scan.</p></div><div className="large-step-icon"><Icon name="book" size={22} /></div></div><div className="criteria-list"><div className="criteria-item"><div className="criteria-icon"><Icon name="user" size={18} /></div><div className="criteria-copy"><strong>Current student status</strong><p><b>Original:</b> Applicants must be enrolled in an accredited institution at the time of application.</p><p><b>Explained:</b> You need to be currently enrolled at an institution that meets the programme’s accreditation requirement.</p><label className="select-label" htmlFor="student-status">What best describes you in this demo?</label><select id="student-status" value={studentStatus} onChange={e => setStudentStatus(e.target.value)}><option value="not-sure">I'm not sure yet</option><option value="yes">I am currently enrolled</option><option value="no">I am not currently enrolled</option></select></div></div><div className="criteria-item"><div className="criteria-icon"><Icon name="file" size={18} /></div><div className="criteria-copy"><strong>Academic requirement</strong><p><b>Original:</b> Applicants must meet the minimum academic criteria described in the programme guidance.</p><p><b>Explained:</b> Check the official guidance to understand the required academic level. This demo does not provide a grade threshold.</p><label className="select-label" htmlFor="academic-status">Have you checked the official criteria?</label><select id="academic-status" value={academicStatus} onChange={e => setAcademicStatus(e.target.value)}><option value="not-sure">Not yet / not sure</option><option value="yes">Yes, I checked them</option><option value="no">I need help finding them</option></select></div></div></div><div className="callout-note caution-note"><Icon name="alert" size={17} /><p><strong>Demo information only.</strong> No real eligibility determination is made here. Confirm all criteria and deadlines using the official application.</p></div><div className="form-card-footer"><button className="button button-quiet" onClick={() => { setStep(1); setValidation(''); }}><Icon name="back" size={15} /> Previous step</button><button className="button button-primary" onClick={() => markComplete(2)}>Mark complete & continue <Icon name="arrow" size={16} /></button></div></div>}

              {step === 3 && <div className="form-card"><div className="card-heading"><div><div className="eyebrow">STEP 04 / 04</div><h2>A moment to review.</h2><p>Check your example details and notes. Nothing is sent anywhere from this demo.</p></div><div className="large-step-icon"><Icon name="check" size={22} /></div></div><div className="review-section"><div className="review-head"><strong>Your details</strong><button className="text-link" onClick={() => setStep(0)}>Edit <Icon name="chevron" size={13} /></button></div><div className="review-detail-grid"><div><small>Full name</small><strong>{name || 'Not provided'}</strong></div><div><small>Email address</small><strong>{email || 'Not provided'}</strong></div><div><small>Course of study</small><strong>{course || 'Not provided'}</strong></div></div></div><div className="review-section"><div className="review-head"><strong>Document checklist</strong><button className="text-link" onClick={() => setStep(1)}>Edit <Icon name="chevron" size={13} /></button></div>{(Object.keys(docLabels) as DocumentKey[]).map(key => <div className="review-line" key={key}><span className={`review-status ${documents[key] ? 'ready' : ''}`}><Icon name={documents[key] ? 'check' : 'clock'} size={14} /></span><span>{docLabels[key].title}</span><span className="review-state">{documents[key] ? 'Ready' : 'Not marked ready'}</span></div>)}</div><div className="review-section"><div className="review-head"><strong>Questions to confirm</strong><span className="status-chip status-pending">Before a real application</span></div><div className="question-item"><Icon name="info" size={16} /><span>Confirm the scholarship's actual eligibility criteria and deadline with the official provider.</span></div><div className="question-item"><Icon name="shield" size={16} /><span>Review the service provider's privacy notice before sharing sensitive information.</span></div></div><div className="callout-note"><Icon name="shield" size={17} /><p><strong>You remain in control.</strong> This is a sample workflow. AccessFlow AI has not submitted an application or contacted a service provider.</p></div><div className="form-card-footer"><button className="button button-quiet" onClick={() => { setStep(2); setValidation(''); }}><Icon name="back" size={15} /> Previous step</button><button className="button button-primary" onClick={() => markComplete(3)}>Demo complete <Icon name="check" size={16} /></button></div></div>}
            </div><aside className="guided-aside"><div className="aside-card guide-card"><div className="aside-card-title"><div className="aside-title-icon"><Icon name="spark" size={17} /></div><div><strong>Explain this instruction</strong><small>AI demo · Sample responses</small></div></div><p className="aside-intro">Try a confusing instruction and see how it can be explained more clearly.</p><label htmlFor="sample-instruction">Choose an example</label><select id="sample-instruction" value={sampleIndex} onChange={e => { setSampleIndex(Number(e.target.value)); setCustomInstruction(''); setExplained(false); }}><option value={0}>Document requirement</option><option value={1}>Eligibility wording</option><option value={2}>Sensitive information</option></select><label htmlFor="custom-instruction">Or paste a short instruction</label><textarea id="custom-instruction" rows={3} placeholder="Paste sample text here…" value={customInstruction} onChange={e => { setCustomInstruction(e.target.value); setExplained(false); }} /><button className="button button-primary button-full" onClick={() => setExplained(true)}>Explain instruction <Icon name="spark" size={15} /></button>{explained && <div className="explanation-result" aria-live="polite"><div className="result-label"><Icon name="check" size={14} /> PLAIN-LANGUAGE VIEW</div><p>{explanation.explanation}</p><strong>What to do next</strong><p>{explanation.action}</p><strong>What is stated</strong><p>{explanation.conditions}</p><div className="uncertainty-note"><Icon name="alert" size={15} /><span>{guessedCustom ? 'This custom text has not been interpreted by a live AI model. ' : ''}{explanation.unclear}</span></div></div>}<div className="mock-ai-note"><Icon name="info" size={14} /><span>This prototype uses sample responses, not a live AI model. Verify important instructions with the original source.</span></div></div><div className="aside-card pace-card"><div className="pace-icon"><Icon name="clock" size={18} /></div><h3>Your pace, your way.</h3><p>There's no timer. You can go back, pause, or change an answer whenever you need.</p><button className="text-link" onClick={() => goTo('accessibility')}>Personalise your experience <Icon name="arrow" size={14} /></button></div><div className="privacy-mini"><Icon name="lock" size={17} /><div><strong>Local demo only</strong><p>Entered answers stay in this page session and are not sent to an AI service.</p></div></div></aside></div>
          </section>}

          {view === 'progress' && <section className="inner-view"><div className="page-title-row"><div><div className="eyebrow">YOUR WORKSPACE</div><h1 className="page-heading">Progress, at a glance.</h1><p className="page-subtitle">A simple view of what you've done and what might need another look.</p></div><button className="button button-outline button-small" onClick={() => goTo('guided')}>Continue application <Icon name="arrow" size={15} /></button></div><div className="progress-hero-card"><div><div className="progress-card-label">OVERALL DEMO PROGRESS</div><div className="progress-number">{progress}<span>%</span></div><p>{doneCount === 4 ? 'You have explored every step in the demo.' : doneCount === 0 ? 'Every journey starts somewhere. Begin with the first step.' : `${4 - doneCount} ${4 - doneCount === 1 ? 'step remains' : 'steps remain'} in the sample workflow.`}</p><button className="button button-primary" onClick={() => goTo('guided')}>{doneCount === 4 ? 'Review application' : 'Continue where I left off'} <Icon name="arrow" size={15} /></button></div><div className="progress-ring" style={{ background: `conic-gradient(#315da8 ${progress}%, #e9e7e1 ${progress}% 100%)` }}><div><strong>{doneCount}<span>/4</span></strong><small>steps done</small></div></div></div><div className="progress-columns"><div className="white-card"><div className="card-section-header"><div><h2>Application steps</h2><p>Your progress updates as you work through the demo.</p></div><span className="soft-count">{doneCount}/4</span></div>{steps.map((s, i) => <button className="progress-step-row" key={s} onClick={() => { setStep(i); goTo('guided'); }}><span className={`progress-step-circle ${completed[i] ? 'complete' : ''}`}>{completed[i] ? <Icon name="check" size={14} /> : `0${i + 1}`}</span><span className="progress-step-text"><strong>{s}</strong><small>{completed[i] ? 'Marked complete' : stepDetails[i]}</small></span><span className={`status-chip ${completed[i] ? 'status-ready' : 'status-pending'}`}>{completed[i] ? 'Complete' : 'In progress'}</span><Icon name="chevron" size={16} /></button>)}</div><div className="white-card"><div className="card-section-header"><div><h2>Document readiness</h2><p>Sample materials you've checked off.</p></div></div>{(Object.keys(docLabels) as DocumentKey[]).map(key => <div className="readiness-row" key={key}><div className="mini-doc-icon"><Icon name="file" size={16} /></div><div className="readiness-copy"><strong>{docLabels[key].title}</strong><span>{documents[key] ? 'Marked ready' : 'Not marked ready'}</span></div><span className={`readiness-dot ${documents[key] ? 'is-ready' : ''}`} /></div>)}<button className="button button-outline button-full margin-top" onClick={() => { setStep(1); goTo('guided'); }}>Review documents <Icon name="arrow" size={15} /></button></div></div><div className="progress-bottom-note"><Icon name="info" size={18} /><div><strong>Progress is not an eligibility decision.</strong><p>These indicators reflect only your interactions with this demo. They do not determine whether you qualify for a real scholarship.</p></div></div></section>}

          {view === 'accessibility' && <section className="inner-view"><div className="eyebrow">MAKE IT WORK FOR YOU</div><h1 className="page-heading">A more comfortable experience.</h1><p className="page-subtitle page-subtitle-wide">Small adjustments can make information easier to read and interactions easier to manage. Choose what feels best for you.</p><div className="settings-layout"><div className="white-card settings-card"><div className="settings-title"><div className="settings-icon"><Icon name="accessibility" size={20} /></div><div><h2>Reading preferences</h2><p>Adjust how information appears across this demo.</p></div></div><div className="setting-row setting-block"><div><strong>Text size</strong><p>Choose a comfortable size for interface text.</p></div><div className="segmented-control" role="group" aria-label="Text size"><button className={textScale === 'standard' ? 'selected' : ''} onClick={() => setTextScale('standard')}>Standard</button><button className={textScale === 'large' ? 'selected' : ''} onClick={() => setTextScale('large')}>Large</button><button className={textScale === 'xlarge' ? 'selected' : ''} onClick={() => setTextScale('xlarge')}>Extra large</button></div></div><div className="setting-row"><div><strong>Comfortable reading width</strong><p>Keep long text in a narrower column for easier tracking.</p></div><button className={`toggle ${wideReading ? 'on' : ''}`} role="switch" aria-checked={wideReading} aria-label="Comfortable reading width" onClick={() => setWideReading(v => !v)}><span /></button></div><div className="setting-row"><div><strong>Reduce motion</strong><p>Limit non-essential movement and transitions.</p></div><button className={`toggle ${reduceMotion ? 'on' : ''}`} role="switch" aria-checked={reduceMotion} aria-label="Reduce motion" onClick={() => setReduceMotion(v => !v)}><span /></button></div><div className="settings-preview"><div className="preview-caption">LIVE PREVIEW</div><h3>Instructions you can follow.</h3><p>Clear words, predictable structure, and enough space to focus on one thing at a time.</p><div className="preview-demo-line"><span /><span /><span /></div></div><button className="button button-outline" onClick={() => { setTextScale('standard'); setWideReading(false); setReduceMotion(true); }}>Reset preferences <Icon name="reset" size={15} /></button></div><div className="settings-side"><div className="white-card checklist-card"><div className="aside-title-icon"><Icon name="check" size={17} /></div><h3>Accessibility by design</h3><p>AccessFlow AI is being designed around predictable, low-friction interactions.</p><ul><li><Icon name="check" size={15} /> Clear labels and instructions</li><li><Icon name="check" size={15} /> Visible keyboard focus</li><li><Icon name="check" size={15} /> Consistent navigation</li><li><Icon name="check" size={15} /> No timed tasks</li><li><Icon name="check" size={15} /> Review and recovery options</li></ul><p className="small-disclaimer">These design choices do not constitute a formal accessibility certification. Further testing is needed.</p></div><div className="access-help-card"><Icon name="help" size={18} /><div><strong>Need a little more help?</strong><p>Visit the guided demo to see instructions broken into smaller steps.</p><button className="text-link" onClick={() => goTo('guided')}>Try the demo <Icon name="arrow" size={14} /></button></div></div></div></div></section>}

          {view === 'privacy' && <section className="inner-view"><div className="eyebrow">TRANSPARENCY FIRST</div><h1 className="page-heading">Your information stays yours.</h1><p className="page-subtitle page-subtitle-wide">A helpful experience should never require you to give up control. Here's how this prototype handles information.</p><div className="privacy-hero"><div className="privacy-illustration"><div className="privacy-orbit orbit-one"></div><div className="privacy-orbit orbit-two"></div><div className="privacy-shield"><Icon name="shield" size={47} /></div><div className="orbit-node node-one"><Icon name="check" size={15} /></div><div className="orbit-node node-two"><Icon name="lock" size={15} /></div></div><div><div className="eyebrow">THE DEMO PROMISE</div><h2>Clear guidance.<br /><em>No hidden submission.</em></h2><p>This is a local prototype. No scholarship application is submitted and the simulated explanation tool does not send your text to an external AI service.</p></div></div><div className="privacy-points">{[{icon:'lock' as IconName,title:'No external AI request',desc:'The instruction explainer uses predefined sample responses and simple rules. It is not connected to a live model.'},{icon:'user' as IconName,title:'No diagnosis required',desc:'The demo does not ask for a medical diagnosis or a personal profile to use its accessibility controls.'},{icon:'shield' as IconName,title:'You remain in control',desc:'Review and edit your answers, choose which items are ready, or clear demo data at any time.'},{icon:'info' as IconName,title:'Understand the limits',desc:'This demo cannot verify real eligibility, validate official deadlines, or explain an organization’s actual data practices.'}].map(item => <div className="privacy-point" key={item.title}><div className="privacy-point-icon"><Icon name={item.icon} size={18} /></div><div><h3>{item.title}</h3><p>{item.desc}</p></div></div>)}</div><div className="privacy-caution"><Icon name="alert" size={19} /><div><strong>Before using any real service</strong><p>Check the official service provider's privacy notice and confirm why any sensitive information is required. Do not paste real identification or medical details into this prototype.</p></div></div><div className="privacy-actions"><div><h3>Want to start fresh?</h3><p>You can clear all answers and checklist states from this session.</p></div><button className="button button-outline" onClick={() => setShowReset(true)}><Icon name="reset" size={15} /> Clear demo data</button></div></section>}

          <footer className="app-footer"><div>© 2026 AccessFlow AI <span className="footer-dot">·</span> Built for more inclusive digital services.</div><div><button onClick={() => goTo('accessibility')}>Accessibility</button><button onClick={() => goTo('privacy')}>Privacy</button><span className="footer-demo-label"><span></span> DEMO MODE</span></div></footer>
        </div>
      </section>

      {showReset && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setShowReset(false); }}><section className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="reset-title"><div className="modal-icon"><Icon name="reset" size={22} /></div><button className="icon-button modal-close" aria-label="Close" onClick={() => setShowReset(false)}><Icon name="close" size={17} /></button><h2 id="reset-title">Clear your demo data?</h2><p>This will clear the information you entered, document selections, and step progress in this demo. This action cannot be undone.</p><div className="modal-actions"><button className="button button-outline" onClick={() => setShowReset(false)}>Keep my progress</button><button className="button button-danger" onClick={resetDemo}>Clear demo data</button></div></section></div>}
    </main>
  );
}
