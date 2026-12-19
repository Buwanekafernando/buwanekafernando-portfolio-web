import React, { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload, FaAws, FaJava } from 'react-icons/fa';
import { FiArrowUpRight, FiLayers, FiCpu, FiCode, FiDatabase, FiSun, FiMoon, FiMenu, FiX, FiAward, FiChevronDown } from 'react-icons/fi';
import { SiDatabricks, SiPython, SiPandas, SiScikitlearn, SiTensorflow, SiHuggingface, SiReact, SiFastapi, SiPostgresql, SiMongodb, SiMysql, SiGit, SiApachespark, SiJavascript, SiTypescript, SiStreamlit, SiNodedotjs, SiGooglecloud, SiGooglegemini } from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';
import profileImg from '../assets/Buwaneka_fernando.jpeg';
import { workExperience, education } from '../data/experience';
import { projects } from '../data/projects';
import { certificates } from '../data/certificates';
import { achievements, leadership } from '../data/achievements';
import '../styles/Intelligence.css';

const publicBase = process.env.PUBLIC_URL || '';
const asset = path => publicBase + path;
const github = 'https://github.com/Buwanekafernando';
const linkedin = 'https://www.linkedin.com/in/buwaneka-fernando-848684237';
const email = 'fernandobuwaneka@gmail.com';
const brands = {
  jkit: '/assets/brands/jkit.jpg',
  boc: '/assets/brands/boc.png',
  sliit: '/assets/brands/sliit.svg',
  fabric: '/assets/brands/fabric.jpg',
  powerbi: '/assets/brands/powerbi.jpg'
};
const stack = [
  { title:'Data & analytics engineering', Icon:FiDatabase, detail:'Lakehouse, ETL/ELT, data modeling and enterprise analytics', tools:[
    ['Databricks',SiDatabricks,'#FF3621'], ['Microsoft Fabric',null,null,brands.fabric], ['Power BI',null,null,brands.powerbi], ['Apache Spark',SiApachespark,'#E25A1C'], ['SQL',FiDatabase,'#49C1DA'], ['Pandas',SiPandas,'#9C87F5']] },
  { title:'AI & machine learning', Icon:FiCpu, detail:'Predictive modeling, NLP, LLM integration and agentic AI', tools:[
    ['Python',SiPython,'#519ED3'], ['Scikit-learn',SiScikitlearn,'#F89939'], ['TensorFlow',SiTensorflow,'#FF8F00'], ['Hugging Face',SiHuggingface,'#F8C74A'], ['Gemini',SiGooglegemini,'#8C9DFF'], ['Streamlit',SiStreamlit,'#FF4B4B']] },
  { title:'Application engineering', Icon:FiCode, detail:'APIs, web systems and application integration', tools:[
    ['FastAPI',SiFastapi,'#009688'], ['React',SiReact,'#61DAFB'], ['JavaScript',SiJavascript,'#F7DF1E'], ['TypeScript',SiTypescript,'#3178C6'], ['Node.js',SiNodedotjs,'#6CB56C'], ['Java',FaJava,'#EF7A37']] },
  { title:'Cloud & databases', Icon:FiLayers, detail:'Cloud services, storage and development workflows', tools:[
    ['Azure',VscAzure,'#168BEA'], ['AWS',FaAws,'#F59D36'], ['Google Cloud',SiGooglecloud,'#4285F4'], ['PostgreSQL',SiPostgresql,'#5999D5'], ['MongoDB',SiMongodb,'#47A248'], ['MySQL',SiMysql,'#659AC0'], ['Git',SiGit,'#F05032']] }
];
const categories = {1:'AI & research',2:'Data & BI',3:'AI & research',4:'AI & research',5:'Data & BI',6:'AI & research',7:'Applications',8:'AI & research',9:'Applications'};
const screenshots = {2:'/assets/bi_application.png',3:'/assets/EventCulture.png',4:'/assets/Homepriceped.png',8:'/assets/WaterTraker.png'};
const special = {id:'alter-ego',title:'AI Alter Ego',description:'Contributed to the interactive AI experience launched at TEDxColombo 2026, connecting scenario-based responses with personalized character results.',tags:['Applied AI','React','FastAPI','Generative AI'],featured:true};
const allProjects = [special,...projects];
const categoryOf = p => p.id==='alter-ego'?'AI & research':categories[p.id];
const links = [['About','about'],['Experience','resume'],['Work','projects'],['Expertise','skills'],['Achievements','achievements']];
function External({href,children,...props}) {return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;}
function Brand({type}) {
  const names={jkit:'John Keells IT',boc:'Bank of Ceylon',sliit:'SLIIT'};
  return <div className={'org-logo '+type}>{brands[type]?<img src={asset(brands[type])} alt={names[type]+' logo'} loading="lazy"/>:<span>JKIT</span>}</div>;
}
function SectionTitle({label,title,children}) {
  return <div className="section-heading"><div><p className="eyebrow">{label}</p><h2>{title}</h2></div>{children}</div>;
}
function ToolTile({tool}) {
  const [name,Icon,color,image] = tool;
  return <div className="tool-tile">{image?<img src={asset(image)} alt="" loading="lazy"/>:<Icon style={{color}} aria-hidden="true"/>}<span>{name}</span></div>;
}
function ProjectVisual({project}) {
  if (screenshots[project.id]) return <div className="project-visual screenshot"><img src={asset(screenshots[project.id])} alt={project.title+' application screenshot'} loading="lazy"/></div>;
  if(project.id===1) return <div className="project-visual pipeline-visual"><div className="pipeline-label">NeuroMark · research workflow</div><div className="pipeline-flow"><span>Consumer<br/>input</span><i/><span>RoBERTa<br/>classifier</span><i/><span>LLM<br/>strategy</span></div><p>Hybrid ML + agentic generation</p></div>;
  if(project.id==='alter-ego') return <div className="project-visual alter-visual"><div><span>TEDx</span><small>Colombo 2026</small></div><div className="alter-grid" aria-hidden="true"><span/><span/><span/><span/><span/><span/><span/><span/><span/></div><p>AI Alter Ego</p></div>;
  return <div className="project-visual text-visual"><div className="visual-icon">{categoryOf(project)==='Data & BI'?<FiDatabase/>:categoryOf(project)==='AI & research'?<FiCpu/>:<FiCode/>}</div><span>{project.tags.slice(0,3).join(' / ')}</span></div>;
}
function ProjectCard({project}) {
  return <article className={'work-card '+(project.id===1?'research-card':'')}><ProjectVisual project={project}/><div className="work-body"><div className="work-meta"><span>{categoryOf(project)}</span>{project.id==='alter-ego'&&<span>Industry contribution</span>}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div>{project.github?<External href={project.github} className="work-link"><FaGithub/> View repository <FiArrowUpRight/></External>:<span className="work-note">John Keells IT · Event project</span>}</div></article>;
}

export default function Home({theme='dark',toggleTheme=()=>{}}) {
  const [menu,setMenu]=useState(false);
  const [filter,setFilter]=useState('Featured');
  const [showCerts,setShowCerts]=useState(false);
  const uniqueCerts=certificates.filter((cert,i,arr)=>arr.findIndex(c=>c.title===cert.title)===i);
  const visibleProjects=allProjects.filter(p=>filter==='All projects'||(filter==='Featured'?p.featured:categoryOf(p)===filter));
  return <div className="intel-site">
    <header className="intel-header"><div className="intel-shell nav-inner">
      <a className="brand" href="#home" aria-label="Buwaneka Fernando home"><span className="brand-mark">BF<span>.</span></span><span className="brand-name">Buwaneka Fernando<small>AI & Data Engineering</small></span></a>
      <nav className={menu?'intel-nav open':'intel-nav'} aria-label="Main navigation">{links.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}<a href="#contact" onClick={()=>setMenu(false)}>Contact</a></nav>
      <div className="nav-actions"><button className="icon-action" onClick={toggleTheme} aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'}>{theme==='dark'?<FiSun/>:<FiMoon/>}</button><a href={asset('/cv.pdf')} download="Buwaneka-Fernando-CV.pdf" className="nav-cv"><FaFileDownload/> CV</a><button className="icon-action mobile-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label="Toggle menu">{menu?<FiX/>:<FiMenu/>}</button></div>
    </div></header>
    <main className="intel-shell" id="home">
      <section className="intel-hero">
        <div className="hero-copy"><p className="eyebrow hero-kicker"><span/> Data Engineering • AI/ML • Cloud Development</p><h1>Buwaneka<br/>Fernando<span>.</span></h1><h2>Building intelligence<br/>from data.</h2><p className="hero-description">Final-year Data Science undergraduate and Data & AI intern. I build intelligent applications, enterprise analytics solutions and scalable data-driven systems.</p><div className="hero-actions"><a className="action-primary" href="#projects">Explore my work <FiArrowUpRight/></a><a className="action-secondary" href={asset('/cv.pdf')} download="Buwaneka-Fernando-CV.pdf"><FaFileDownload/> Download CV</a></div><div className="hero-social"><External href={github}><FaGithub/> GitHub</External><External href={linkedin}><FaLinkedin/> LinkedIn</External><a href={'mailto:'+email}><FaEnvelope/> Email</a></div></div>
        <div className="hero-panel"><div className="portrait-wrap"><img src={profileImg} alt="Buwaneka Fernando"/><div className="portrait-label"><span>Based in Sri Lanka</span><small>Data Science · SLIIT</small></div></div><div className="system-card"><div className="system-top"><span>How I approach data & AI</span><FiLayers/></div><div className="system-flow"><div><FiDatabase/><span>Data</span></div><i/><div><FiCpu/><span>Intelligence</span></div><i/><div><FiCode/><span>Applications</span></div></div></div></div>
      </section>
      <section className="affiliation-strip" aria-label="Professional and academic background"><div className="affiliation-label">My professional &<br/>academic journey</div><div><Brand type="jkit"/><span>John Keells IT<small>Current internship</small></span></div><div><Brand type="boc"/><span>Bank of Ceylon<small>Previous internship</small></span></div><div><Brand type="sliit"/><span>SLIIT<small>Data Science</small></span></div></section>
      <section id="about" className="intel-section about-intel"><SectionTitle label="About" title="From data to real-world impact."/><div className="about-content-new"><p>I combine data engineering, machine learning, cloud platforms and full-stack development to turn complex data into useful products and business insights. My experience spans enterprise dashboards, Data Lakehouse initiatives, multi-agent applications and NLP research.</p><div className="about-facts"><div><strong>2</strong><span>Industry internships</span></div><div><strong>{allProjects.length}</strong><span>Project showcases</span></div><div><strong>{uniqueCerts.length}</strong><span>Courses & credentials</span></div></div></div></section>
      <section id="resume" className="intel-section"><SectionTitle label="Career journey" title="Experience & education."/><div className="career-grid"><div className="career-column"><h3 className="column-heading">Professional experience</h3>{workExperience.map((job,index)=><article className="career-item" key={job.id}><Brand type={index===0?'jkit':'boc'}/><div className="career-text"><div className="career-top"><span>{job.organization}</span><time>{job.period}</time></div><h3>{job.title}</h3><p>{job.description}</p><div className="tags">{(index===0?['Databricks','Microsoft Fabric','AI/ML']:['Data Lakehouse','Banking applications']).map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div><div className="career-column"><h3 className="column-heading">Education</h3>{education.map(item=><article className="career-item" key={item.id}><Brand type="sliit"/><div className="career-text"><div className="career-top"><span>SLIIT</span><time>{item.period}</time></div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div></section>
      <section id="projects" className="intel-section"><SectionTitle label="Project portfolio" title="Selected work."><External href={github} className="text-link">GitHub profile <FiArrowUpRight/></External></SectionTitle><div className="filter-panel" aria-label="Filter projects">{['Featured','All projects','AI & research','Data & BI','Applications'].map(f=><button key={f} aria-pressed={filter===f} className={filter===f?'selected':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="work-grid">{visibleProjects.map(p=><ProjectCard project={p} key={p.id}/>)}</div></section>
      <section id="skills" className="intel-section"><SectionTitle label="Technical expertise" title="The engineering stack."/><div className="stack-grid">{stack.map(({title,Icon,detail,tools})=><article key={title} className="stack-group"><div className="stack-heading"><Icon/><div><h3>{title}</h3><p>{detail}</p></div></div><div className="tool-grid">{tools.map(tool=><ToolTile key={tool[0]} tool={tool}/>)}</div></article>)}</div><p className="stack-extra">Additional experience: C++, Kotlin, PHP, Oracle Database, SQLite, SQL Server, Spring Boot, Vue.js, REST APIs, Google Maps API, Jupyter, Postman, GitHub.</p></section>
      <section id="achievements" className="intel-section"><SectionTitle label="Beyond the code" title="Achievements & leadership."/><div className="achievement-grid-new"><div><h3 className="column-heading">Recognition</h3>{achievements.map(item=><article className="recognition" key={item.id}><FiAward/><div><h3>{item.title}</h3><span>{item.organization}</span><p>{item.description}</p></div></article>)}</div><div><h3 className="column-heading">Leadership & volunteering</h3>{leadership.map(item=><article className="recognition" key={item.id}><div className="letter-logo">{item.id===1?'A':'R'}</div><div><h3>{item.organization}</h3><span>{item.period}</span><p>{item.roles}</p></div></article>)}</div></div></section>
      <section id="certificates" className="intel-section"><SectionTitle label="Continuous learning" title="Certifications & courses."/><div className="cert-list">{(showCerts?uniqueCerts:uniqueCerts.slice(0,6)).map(cert=><External href={cert.link} className="cert-row" key={cert.id}><div className="cert-symbol"><FiAward/></div><div><h3>{cert.title}</h3><p>{cert.issuer}</p></div><time>{cert.date}</time><FiArrowUpRight/></External>)}</div><button className="action-secondary more-certs" onClick={()=>setShowCerts(!showCerts)} aria-expanded={showCerts}>{showCerts?'Show fewer credentials':'View all '+uniqueCerts.length+' credentials'} <FiChevronDown/></button></section>
      <section id="contact" className="contact-intel"><div><p className="eyebrow">Contact</p><h2>Let's build something<br/>meaningful<span>.</span></h2><p>Open to conversations about AI, data engineering, analytics and technology projects.</p></div><div className="contact-actions"><a className="action-primary" href={'mailto:'+email}><FaEnvelope/> Get in touch <FiArrowUpRight/></a><External href={linkedin} className="action-secondary"><FaLinkedin/> Connect on LinkedIn</External><a className="contact-email" href={'mailto:'+email}>{email}</a></div></section>
    </main>
    <footer className="intel-footer intel-shell"><span>© {new Date().getFullYear()} Buwaneka Fernando</span><span>Built around AI, data & engineering.</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
