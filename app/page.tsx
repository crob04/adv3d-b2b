import Image from 'next/image';
import { ContactLink } from '@/components/ContactLink';

const capabilities = [
  ['HP Multi Jet Fusion (MJF)', 'Discuss functional nylon (PA12) parts, housings, and repeat batches. Ask about AMT PostPro vapor smoothing when the surface finish matters.'],
  ['Selective laser sintering (SLS)', 'Discuss complex geometries and nylon parts suited to a powder-bed process.'],
  ['Filament printing (FDM)', 'Discuss fit models, assembly aids, 3D printed jigs and fixtures, and material-specific builds.'],
];

const steps = [
  ['Brief the work', 'Send the intended use, quantity, critical dimensions, finish, and target date. If your files are restricted, ask about the transfer process first.'],
  ['Agree the plan', 'Review process and material options, feasibility, inspection needs, packaging, and timing before committing to a run.'],
  ['Quote, build, and hand off', 'Confirm the agreed revision and scope. If you plan to reorder, tell us what needs to stay consistent across batches.'],
];

const questions = [
  ['Are the parts made in the USA?', 'Yes. Parts are printed and finished at our facility in Kinston, North Carolina.'],
  ['Can 3D printing replace injection molding for a low-volume run?', 'Often, for small quantities or as bridge production while a mold is being made. Share the part, quantity, and how long you need parts before tooling is ready, and we’ll tell you whether printing makes sense.'],
  ['Can you reproduce an obsolete or broken part?', 'Ask us. We can scan an existing part and build a CAD model from it, then quote printing the replacement. Start by sending photos and telling us what the part does.'],
  ['What’s the difference between white label, blind shipping, and drop shipping?', 'White label means the parts go out under your brand, not ours. Blind shipping means the package carries no Advanced 3D name. Drop shipping means parts ship straight to your customer instead of to you. Tell us which you need, and we’ll confirm what we can support before the run.'],
  ['Is there a minimum order?', 'Share the part and estimated quantity. Any minimum, lead time, and price depend on the process, material, and scope and will be confirmed in your quote.'],
  ['Can you review my tolerances and inspection needs?', 'Yes. Flag the critical dimensions or fit requirements and include any requested inspection records or material documents before quoting. We will confirm what the job can support.'],
  ['Is my project ready to quote?', 'A CAD model or drawing helps, but you can start with a brief. Include the intended use, target batch size, required finish, and need-by date.'],
  ['How do we handle an NDA or private client files?', 'Start with a non-confidential summary. Ask us to agree on the NDA, file transfer, approvals, and any client communication before exchanging restricted files.'],
];

export default function Home() {
  return (
    <>
      <section className="hero section">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">Contract 3D printing · Made in Kinston, North Carolina</p>
            <h1>Contract 3D printing in North Carolina for OEMs and white-label partners</h1>
            <p className="lede">Bring a part, drawing, or production brief. We’ll help scope the process, material, and inspection for a short run, a bridge production run before tooling, or a repeat order.</p>
            <div className="actions">
              <a className="button primary" href="#production">Request a production quote</a>
              <a className="button secondary" href="#white-label">Discuss white-label manufacturing</a>
            </div>
            <p className="hero-facts">HP Multi Jet Fusion · Selective laser sintering · Filament printing</p>
          </div>
          <figure className="hero-media">
            <Image src="/brand/production-bracket.jpg" alt="Black 3D-printed bracket with reinforced struts and mounting holes" width={780} height={500} sizes="(min-width: 950px) 45vw, 100vw" priority />
            <figcaption>Example printed component: reinforced bracket with mounting holes.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section muted" aria-labelledby="paths">
        <div className="shell">
          <p className="eyebrow">Start here</p>
          <h2 id="paths">Choose the kind of project you’re bringing.</h2>
          <div className="two-up">
            <article className="card path" id="production" tabIndex={-1}>
              <p className="eyebrow">01 · For OEM and sourcing teams</p>
              <h3>Production &amp; contract manufacturing</h3>
              <p>Scope production components, low-volume runs that don’t justify an injection mold, bridge production, or jigs and fixtures for your own assembly line.</p>
              <ul><li>Share a CAD revision or drawing and intended use.</li><li>Include quantity, critical dimensions, finish, and target date.</li><li>Flag inspection records or material documentation up front.</li></ul>
              <ContactLink className="button primary" intent="production">Open the quote inquiry form</ContactLink>
            </article>
            <article className="card path" id="white-label" tabIndex={-1}>
              <p className="eyebrow">02 · For studios, engineering firms, and resellers</p>
              <h3>White-label 3D printing service</h3>
              <p>Add manufacturing capacity to work you deliver to clients, from overflow printing for print farms and design studios to parts for resellers and Shopify or Etsy sellers. Start by agreeing who approves the job and who receives the parts.</p>
              <ul><li>Describe a sample job without sharing restricted files.</li><li>Ask about confidentiality and an appropriate transfer route.</li><li>Identify packaging, labeling, reporting, and delivery requirements, including whether parts ship to you or to your customer.</li></ul>
              <a className="button secondary" href="mailto:partnerships@advanc3d.com?subject=White-label%20manufacturing%20inquiry&amp;body=Hi%20Advanced%203D%2C%0A%0AI%27d%20like%20to%20discuss%20a%20white-label%20manufacturing%20relationship.%0A%0APart%20or%20project%3A%0AEstimated%20quantity%3A%0APackaging%20or%20delivery%20needs%3A%0AConfidentiality%20or%20file-transfer%20requirements%3A%0A">Draft a partnership email</a>
              <p className="fine">Opens your email app. Prefer the web? <ContactLink intent="white_label">Use the contact form</ContactLink> and mention white-label manufacturing.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="capabilities">
        <div className="shell">
          <p className="eyebrow">Manufacturing capabilities</p>
          <h2>Match the process to the part.</h2>
          <p className="intro">Tell us how the part is used, what it interfaces with, and what has to hold up in service. We’ll discuss process, material, and finishing options for that job, including dyeing, media blasting, and vapor smoothing for MJF parts.</p>
          <div className="three-up">
            {capabilities.map(([title, description]) => (
              <article className="card" key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
          <a className="text-link" href="https://advanc3dinc.com/our-technology/">Explore Advanced 3D’s equipment and processes</a>
        </div>
      </section>

      <section className="section dark" id="process">
        <div className="shell">
          <p className="eyebrow">How it works</p>
          <h2>From project brief to production.</h2>
          <ol className="three-up steps">
            {steps.map(([title, description], index) => (
              <li key={title}><span className="step-num" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Before you get started</p><h2>Common purchasing questions.</h2></div>
          <div className="faq-list">
            {questions.map(([question, answer]) => (<details key={question}><summary>{question}</summary><p>{answer}</p></details>))}
          </div>
        </div>
      </section>

      <section className="compact muted" aria-label="Start an inquiry">
        <div className="shell closing"><div><h2>Tell us what needs to be made.</h2><p>A brief is enough to start. We’ll confirm what we need to scope the work.</p></div>
          <div className="actions"><a className="button primary" href="#production">Request a production quote</a><a className="button secondary" href="#white-label">Discuss white-label manufacturing</a></div>
        </div>
      </section>
      <footer className="footer"><div className="shell footer-inner"><span>Advanced 3D · Kinston, North Carolina</span><a href="https://advanc3dinc.com/">Main website</a><a href="https://advanc3dinc.com/contact-us/">Contact</a></div></footer>
    </>
  );
}
