import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowRight, Cloud, Code2, Container, Github, GitBranch,
  Linkedin, LockKeyhole, LogIn, LogOut, Menu, Server, ShieldCheck,
  Terminal, Workflow, X, CheckCircle2, Circle, LoaderCircle,
} from 'lucide-react';
import { keycloak, keycloakConfigured } from './keycloak';

const skills = [
  { name: 'Linux', detail: 'System administration & permissions', icon: Terminal, level: 'Hands-on' },
  { name: 'Docker', detail: 'Images, containers & Compose', icon: Container, level: 'Hands-on' },
  { name: 'Kubernetes', detail: 'RKE2, workloads, services & storage', icon: Workflow, level: 'Hands-on' },
  { name: 'AWS', detail: 'EC2 and cloud infrastructure basics', icon: Cloud, level: 'Learning' },
  { name: 'Git & GitHub', detail: 'Version control and collaboration', icon: GitBranch, level: 'Hands-on' },
  { name: 'Ansible', detail: 'Configuration management basics', icon: Server, level: 'Learning' },
];

const pipelineSteps = ['Source', 'Build', 'Container', 'Deploy'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState('');
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(-1);

  useEffect(() => {
    let active = true;
    if (!keycloakConfigured || !keycloak) {
      setAuthReady(true);
      return () => { active = false; };
    }
    keycloak.init({ onLoad: 'check-sso', pkceMethod: 'S256', checkLoginIframe: false })
      .then((isAuthenticated) => {
        if (!active) return;
        setAuthenticated(isAuthenticated);
        if (isAuthenticated) setUser(keycloak.tokenParsed || null);
        setAuthReady(true);
      })
      .catch(() => {
        if (!active) return;
        setAuthError('Could not connect to the identity provider. Check the Keycloak HTTPS URL and client settings.');
        setAuthReady(true);
      });
    return () => { active = false; };
  }, []);

  const login = async () => {
    if (!keycloakConfigured || !keycloak) {
      setAuthError('Keycloak HTTPS is not configured yet. Follow the setup notes in README.md first.');
      return;
    }
    try { await keycloak.login(); }
    catch { setAuthError('Login could not be started. Check the Keycloak server and redirect URI settings.'); }
  };

  const logout = async () => {
    if (keycloak) await keycloak.logout({ redirectUri: window.location.origin });
  };

  const runPipeline = () => {
    if (pipelineRunning) return;
    setPipelineRunning(true);
    setPipelineStep(0);
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      setPipelineStep(step);
      if (step >= pipelineSteps.length) {
        window.clearInterval(timer);
        setPipelineRunning(false);
      }
    }, 850);
  };

  const roles = keycloak?.realmAccess?.roles || [];
  const displayName = user?.name || user?.preferred_username || 'Authenticated user';

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Bhavya Bagra home"><span className="brand-mark">BB</span><span>bhavya<span className="muted">.dev</span></span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Journey</a>
          <a href="#lab" onClick={() => setMenuOpen(false)}>Lab</a>
        </nav>
        <div className="nav-actions">
          {authenticated ? <button className="button button-small button-outline" onClick={logout}><LogOut size={15} /> Logout</button> : <button className="button button-small button-primary" onClick={login} disabled={!authReady}><LogIn size={15} /> {authReady ? 'Login' : 'Loading...'}</button>}
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot" /> OPEN TO LEARNING & OPPORTUNITIES</div>
            <h1>Building reliable<br /><span className="gradient-text">cloud infrastructure.</span></h1>
            <p className="hero-lead">I'm <strong>Bhavya Bagra</strong>, a BCA student focused on DevOps and Cloud. I enjoy learning Linux, containerization, Kubernetes and automation by building practical labs.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#lab">Explore my lab <ArrowRight size={17} /></a>
              <a className="button button-outline" href="#about">About me <ArrowDown size={16} /></a>
            </div>
            <div className="hero-meta"><span><span className="status-dot" /> Based in Rajasthan, India</span><span>DevOps & Cloud Intern</span></div>
          </div>
          <div className="terminal-card" aria-label="Terminal illustration">
            <div className="terminal-head"><div className="window-dots"><i /><i /><i /></div><span>devops-lab — bash</span><span className="terminal-lock"><LockKeyhole size={13} /></span></div>
            <div className="terminal-body">
              <p><span className="term-green">bhavya@cloud</span>:<span className="term-blue">~</span>$ whoami</p><p className="term-output">devops-learner</p>
              <p><span className="term-green">bhavya@cloud</span>:<span className="term-blue">~</span>$ kubectl get skills</p>
              <div className="term-table"><span>LINUX</span><b>READY</b><span>DOCKER</span><b>READY</b><span>KUBERNETES</span><b>LEARNING</b><span>AWS</span><b>LEARNING</b></div>
              <p className="terminal-last"><span className="term-green">bhavya@cloud</span>:<span className="term-blue">~</span>$ <span className="cursor" /></p>
            </div>
            <div className="terminal-foot"><span><Circle size={8} fill="currentColor" /> LAB ENVIRONMENT</span><span>BUILDING · BREAKING · LEARNING</span></div>
          </div>
          <div className="hero-scroll">SCROLL TO EXPLORE <ArrowDown size={13} /></div>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="section-grid"><div><h2>Curious by nature.<br /><span className="muted-heading">Practical by habit.</span></h2></div><div className="about-text"><p>I believe the best way to learn infrastructure is to build it, troubleshoot it, and understand why it works. My current focus is strengthening the fundamentals that keep applications reliable and deployments repeatable.</p><div className="about-tags"><span>Problem solving</span><span>Hands-on labs</span><span>Continuous learning</span></div></div></div>
        </section>

        <section className="section-wrap" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div><div className="section-heading"><h2>Tools I work with.</h2><p>Core technologies I'm practicing through labs and projects.</p></div>
          <div className="skills-grid">{skills.map(({ name, detail, icon: Icon, level }) => <article className="skill-card" key={name}><div className="skill-icon"><Icon size={21} /></div><div className="skill-content"><div className="skill-title"><h3>{name}</h3><span>{level}</span></div><p>{detail}</p></div></article>)}</div>
        </section>

        <section className="section-wrap journey-section" id="experience">
          <div className="section-kicker">03 / JOURNEY</div><div className="section-heading"><h2>Learning through practice.</h2><p>A growing foundation in software, systems and cloud infrastructure.</p></div>
          <div className="journey-grid"><article className="journey-card"><div className="journey-icon"><Code2 /></div><span className="card-label">EDUCATION</span><h3>Bachelor of Computer Applications</h3><p>Currently pursuing BCA, building a foundation in computer applications and software concepts.</p><span className="card-foot">BCA · IN PROGRESS</span></article><article className="journey-card"><div className="journey-icon"><Workflow /></div><span className="card-label">HANDS-ON TRAINING</span><h3>DevOps & Cloud Computing</h3><p>Practical learning through Linux, Docker, Git, Kubernetes and cloud labs, including deployment and troubleshooting exercises.</p><span className="card-foot">TRAINING & LABS</span></article><article className="journey-card"><div className="journey-icon"><Server /></div><span className="card-label">CURRENT FOCUS</span><h3>Kubernetes & Identity</h3><p>Exploring RKE2, Rancher, PostgreSQL and Keycloak in a self-managed AWS learning environment.</p><span className="card-foot">PERSONAL LAB</span></article></div>
        </section>

        <section className="section-wrap lab-section" id="lab">
          <div className="section-kicker">04 / INTERACTIVE LAB</div><div className="lab-panel"><div className="lab-copy"><div className="lab-label"><span className="pulse-dot" /> CI/CD SIMULATION</div><h2>From source<br />to deployment.</h2><p>A small interactive demo of a typical delivery pipeline. Trigger it and watch each stage complete.</p><button className="button button-primary" onClick={runPipeline} disabled={pipelineRunning}>{pipelineRunning ? <><LoaderCircle className="spin" size={17} /> Pipeline running</> : <><Workflow size={17} /> Trigger pipeline</>}</button></div><div className="pipeline"><div className="pipeline-top"><span>PIPELINE / #001</span><span className={pipelineStep === 4 ? 'pipeline-status done' : 'pipeline-status'}>{pipelineStep === 4 ? 'SUCCESS' : pipelineRunning ? 'RUNNING' : 'IDLE'}</span></div><div className="pipeline-track">{pipelineSteps.map((step, index) => <div className="pipeline-step" key={step}><div className={`pipeline-node ${index < pipelineStep ? 'complete' : index === pipelineStep && pipelineRunning ? 'active' : ''}`}>{index < pipelineStep ? <CheckCircle2 size={18} /> : <span>0{index + 1}</span>}</div><div><strong>{step}</strong><small>{['Git push','Build app','Create image','Release'][index]}</small></div>{index < pipelineSteps.length - 1 && <div className={`pipeline-line ${index < pipelineStep - 1 ? 'complete' : ''}`} />}</div>)}</div><div className="pipeline-log"><span className="log-prompt">$</span> {pipelineStep === 4 ? 'Pipeline completed successfully.' : pipelineRunning ? `${pipelineSteps[Math.min(pipelineStep, 3)]} stage in progress...` : 'Waiting for pipeline trigger...'}<span className="cursor" /></div></div></div>
        </section>

        <section className="section-wrap auth-section" id="account"><div className="section-kicker">05 / IDENTITY LAB</div><div className="auth-card"><div className="auth-icon"><ShieldCheck size={24} /></div><div className="auth-copy"><h2>Keycloak identity demo</h2><p>Sign in through the <strong>devops-lab</strong> realm to see the authenticated profile and assigned realm roles.</p>{!keycloakConfigured && <p className="config-note">Keycloak HTTPS endpoint is not configured yet. See README.md before enabling login.</p>}{authError && <p className="error-note">{authError}</p>}</div><div className="auth-action">{authenticated ? <div className="signed-in"><span className="signed-dot" /> Signed in</div> : <button className="button button-primary" onClick={login} disabled={!authReady}><LogIn size={16} /> Sign in</button>}</div>{authenticated && <div className="user-panel"><div><span className="user-label">SIGNED-IN ACCOUNT</span><strong>{displayName}</strong><small>{user?.email || user?.preferred_username || 'No email claim returned'}</small></div><div><span className="user-label">REALM ROLES</span><div className="role-list">{roles.length ? roles.map((role) => <span key={role}>{role}</span>) : <span>no realm roles assigned</span>}</div></div><button className="button button-outline button-small" onClick={logout}><LogOut size={14} /> Logout</button></div>}</div></section>

        {authenticated && <section className="section-wrap protected-section"><div className="section-kicker">PROTECTED CONTENT</div><div className="protected-card"><LockKeyhole size={20} /><div><h3>Welcome, {displayName}</h3><p>This section is visible only after a successful Keycloak login. Your app has authenticated a user through OpenID Connect.</p>{roles.includes('portfolio-admin') ? <span className="admin-label">PORTFOLIO ADMIN ROLE DETECTED</span> : <span className="user-label">STANDARD AUTHENTICATED SESSION</span>}</div></div></section>}
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">BB</span><span>bhavya<span className="muted">.dev</span></span></a><span>Designed & built with curiosity. © {new Date().getFullYear()} Bhavya Bagra.</span><div className="social-links"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a></div></footer>
    </div>
  );
}
