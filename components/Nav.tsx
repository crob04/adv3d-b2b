import Image from 'next/image';

export default function Nav() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <div className="shell masthead">
          <a className="wordmark" href="https://advanc3dinc.com/" aria-label="Advanced 3D main website">
            <Image src="/brand/advanced-3d-logo.png" alt="Advanced 3D" width={170} height={32} priority />
          </a>
          <nav aria-label="Page navigation">
            <a href="#capabilities">Capabilities</a>
            <a href="#process">How it works</a>
            <a href="#faq">FAQ</a>
            <a className="button primary nav-cta" href="#production">Request a quote</a>
          </nav>
        </div>
      </header>
    </>
  );
}
