import React from 'react';
import { ArrowUpRight, Github, Menu, Sparkles, X } from 'lucide-react';
import { projects } from './Projects';

const illustrationStyles = [
    { background: 'linear-gradient(135deg, #f2d9ce 0%, #f0c9b9 100%)', accent: '#a65b45' },
    { background: 'linear-gradient(135deg, #d8e3d5 0%, #c3d9c6 100%)', accent: '#58775d' },
    { background: 'linear-gradient(135deg, #e1daeb 0%, #d3c6e3 100%)', accent: '#72578e' },
    { background: 'linear-gradient(135deg, #d8e4ea 0%, #c5dbe3 100%)', accent: '#4d7888' },
    { background: 'linear-gradient(135deg, #eee2c5 0%, #e8d7aa 100%)', accent: '#947535' },
    { background: 'linear-gradient(135deg, #ebd7df 0%, #e3c3d3 100%)', accent: '#925d77' },
];

export default function ProjectsV3() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    return (
        <>
        <nav className="projects-v3-nav" aria-label="Main navigation">
            <a className="projects-v3-nav-brand" href="/home-design" aria-label="Aura 7F home">
                <img src="/navicon.png" alt="" />
                <span>AURA <strong>7F</strong></span>
            </a>
            <div className="projects-v3-nav-links">
                <a className="projects-v3-nav-link" href="/home-design">Home</a>
                <a className="projects-v3-nav-link" href="/members-v3">Members</a>
                <a className="projects-v3-nav-link" href="/events-design">Events</a>
                <a className="projects-v3-nav-link" href="/newprojects-v3" aria-current="page">Projects</a>
                <a className="projects-v3-nav-link" href="/about">About</a>
                <a className="projects-v3-nav-login" href="/login-design">Login</a>
            </div>
            <button
                className="projects-v3-nav-toggle"
                type="button"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="projects-v3-mobile-menu"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
                {isMobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
            {isMobileMenuOpen && (
                <div className="projects-v3-mobile-menu" id="projects-v3-mobile-menu">
                    <a href="/home-design" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
                    <a href="/members-v3" onClick={() => setIsMobileMenuOpen(false)}>Members</a>
                    <a href="/events-design" onClick={() => setIsMobileMenuOpen(false)}>Events</a>
                    <a href="/newprojects-v3" aria-current="page" onClick={() => setIsMobileMenuOpen(false)}>Projects</a>
                    <a href="/about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
                    <a href="/login-design" onClick={() => setIsMobileMenuOpen(false)}>Login</a>
                </div>
            )}
        </nav>
        <main className="projects-v3">
            <style>{`
                @font-face {
                    font-family: Switzer;
                    src: url("https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/aura-weekly-2026-11/d1bf801ffb1a6096def70a7c532255722ad87d948b13a8a586e342f7091f8ee4.woff2") format("woff2-variations");
                    font-weight: 100 900;
                    font-style: normal;
                    font-display: swap;
                }
                @font-face {
                    font-family: "PP Pangaia";
                    src: url("https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/aura-weekly-2026-11/4e40a135ca1cf92ac998da695c53dba7ca1b1b4b6cf6fbf86b4a7d2b952f0ce1.woff2") format("woff2");
                    font-weight: 300;
                    font-style: normal;
                    font-display: swap;
                }
                .projects-v3 {
                    --paper: #f4efe4;
                    --ink: #292a27;
                    --muted: #6b6b63;
                    min-height: 100vh;
                    padding-top: 61px;
                    overflow-x: hidden;
                    background:
                        radial-gradient(ellipse at 50% -18%, rgba(255,255,255,.92), transparent 48%),
                        var(--paper);
                    color: var(--ink);
                    font-family: Switzer, Arial, sans-serif;
                }
                .projects-v3 * { box-sizing: border-box; }
                .projects-v3-nav {
                    position: fixed;
                    z-index: 50;
                    top: 10px;
                    left: 50%;
                    width: min(1136px, calc(100% - 48px));
                    min-height: 64px;
                    padding: 7px 12px 7px 18px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 18px;
                    transform: translateX(-50%);
                    border: 1px solid rgba(49,45,38,.1);
                    border-radius: 999px;
                    background: rgba(250,248,243,.94);
                    box-shadow: 0 12px 36px rgba(55,46,34,.12);
                    backdrop-filter: blur(16px);
                }
                .projects-v3-nav-brand {
                    min-width: max-content;
                    display: inline-flex;
                    align-items: center;
                    gap: 9px;
                    color: #24231f;
                    font-family: 'Clash', Switzer, Arial, sans-serif;
                    font-size: 15px;
                    font-weight: 800;
                    letter-spacing: .08em;
                    text-decoration: none;
                }
                .projects-v3-nav-brand img {
                    width: 36px;
                    height: 36px;
                    object-fit: contain;
                    filter: drop-shadow(0 2px 4px rgba(48,35,18,.24));
                }
                .projects-v3-nav-brand strong {
                    color: #d97706;
                    font-weight: inherit;
                }
                .projects-v3-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 3px;
                }
                .projects-v3-nav-link,
                .projects-v3-nav-login {
                    min-height: 34px;
                    padding: 0 12px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 999px;
                    color: #4a4943;
                    font-family: 'Clash', Switzer, Arial, sans-serif;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: .1em;
                    text-decoration: none;
                    text-transform: uppercase;
                    transition: background-color .2s ease, color .2s ease, box-shadow .2s ease;
                }
                .projects-v3-nav-link:hover {
                    background: rgba(41,42,39,.07);
                    color: #292a27;
                }
                .projects-v3-nav-link[aria-current="page"] {
                    background: #20211f;
                    color: #f4d03f;
                    box-shadow: 0 4px 12px rgba(32,33,31,.18);
                }
                .projects-v3-nav-login {
                    margin-left: 5px;
                    padding: 0 18px;
                    background: #f4d03f;
                    color: #24231f;
                    box-shadow: 0 3px 8px rgba(180,137,19,.18);
                }
                .projects-v3-nav-login:hover {
                    background: #e8c334;
                    color: #24231f;
                }
                .projects-v3-nav-toggle { display: none; }
                .projects-v3-mobile-menu { display: none; }
                .projects-v3-content {
                    width: min(1160px, calc(100% - 48px));
                    margin: 0 auto;
                    padding: clamp(58px, 8vw, 104px) 0 96px;
                }
                .projects-v3-heading {
                    margin: 0;
                    text-align: left;
                    font-family: "PP Pangaia", Georgia, serif;
                    font-size: clamp(65px, 7.8vw, 130px);
                    font-weight: 300;
                    letter-spacing: -.055em;
                    line-height: .93;
                    color: #1c1c1c;
                    text-shadow: 0 0 0.035em currentColor;
                    text-wrap: balance;
                }
                .projects-v3-heading em {
                    color: #6d5477;
                    font-weight: 300;
                    text-shadow: 0 0 0.035em currentColor;
                    white-space: nowrap;
                }
                .projects-v3-intro {
                    margin: 19px auto 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;
                    color: var(--muted);
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: .18em;
                    text-align: center;
                    text-transform: uppercase;
                }
                .projects-v3-intro svg { color: #b48c56; }
                .projects-v3-grid {
                    margin-top: clamp(40px, 6vw, 68px);
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    align-items: stretch;
                    gap: 28px;
                }
                .projects-v3-card {
                    min-width: 0;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    border: 1px solid #e8dfd1;
                    border-radius: 15px;
                    background: linear-gradient(180deg, #fffdf8 0%, #f7f3eb 100%);
                    box-shadow: 0 12px 30px rgba(67,55,36,.07);
                    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
                }
                .projects-v3-card:hover {
                    transform: translateY(-5px);
                    border-color: #d2c2a8;
                    box-shadow: 0 20px 42px rgba(67,55,36,.14);
                }
                .projects-v3-art {
                    position: relative;
                    min-height: 190px;
                    overflow: hidden;
                    display: grid;
                    place-items: center;
                    box-shadow: inset 0 0 0 1px #fff6, inset 0 1px 0 #fff8,
                        inset 0 -12px 24px #33261e10;
                }
                .projects-v3-art::before,
                .projects-v3-art::after {
                    position: absolute;
                    content: '';
                    border: 1px solid rgba(255,255,255,.55);
                    border-radius: 50%;
                }
                .projects-v3-art::before {
                    width: 205px;
                    height: 205px;
                    transform: translate(-45px, 30px);
                }
                .projects-v3-art::after {
                    width: 145px;
                    height: 145px;
                    transform: translate(51px, -39px);
                }
                .projects-v3-art-index {
                    position: absolute;
                    top: 17px;
                    left: 19px;
                    color: rgba(45,42,36,.56);
                    font-family: "PP Pangaia", Georgia, serif;
                    font-size: 12px;
                    letter-spacing: .12em;
                }
                .projects-v3-art-icon {
                    position: relative;
                    z-index: 1;
                    width: 76px;
                    height: 76px;
                    display: grid;
                    place-items: center;
                    border: 1px solid rgba(255,255,255,.72);
                    border-radius: 23px;
                    background: rgba(255,255,255,.48);
                    box-shadow: 0 12px 30px rgba(65,49,32,.1);
                    backdrop-filter: blur(5px);
                    transition: transform .25s ease;
                }
                .projects-v3-card:hover .projects-v3-art-icon { transform: rotate(-5deg) scale(1.06); }
                .projects-v3-art-icon > div { display: flex; align-items: center; justify-content: center; }
                .projects-v3-art-icon svg { width: 32px; height: 32px; color: var(--art-accent); }
                .projects-v3-card-body {
                    flex: 1;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    padding: 23px 23px 20px;
                }
                .projects-v3-card h2 {
                    margin: 0;
                    font-family: "PP Pangaia", Georgia, serif;
                    font-size: 23px;
                    font-weight: 300;
                    letter-spacing: -.025em;
                    line-height: 1.2;
                    color: #6d5477;
                }
                .projects-v3-description {
                    height: 69px;
                    min-height: 69px;
                    margin: 12px 0 19px;
                    color: #696a64;
                    font-size: 14px;
                    font-weight: 400;
                    line-height: 1.65;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 3;
                    line-clamp: 3;
                    overflow: hidden;
                }
                .projects-v3-tags {
                    min-height: 0;
                    flex: 0 1 auto;
                    display: flex;
                    flex-wrap: wrap;
                    align-content: flex-start;
                    gap: 7px;
                }
                .projects-v3-card-meta {
                    width: 100%;
                    margin-top: auto;
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    gap: 10px;
                }
                .projects-v3-tag {
                    padding: 6px 9px;
                    border: 1px solid #e6dfd2;
                    border-radius: 999px;
                    background: #f6f2e9;
                    color: #666258;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: .045em;
                    text-transform: uppercase;
                }
                .projects-v3-links { display: flex; align-items: center; gap: 8px; }
                .projects-v3-link {
                    min-height: 34px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 6px;
                    color: #54564f;
                    font-size: 11px;
                    font-weight: 600;
                    text-decoration: none;
                    transition: color .2s ease;
                }
                .projects-v3-link:hover { color: #98774c; }
                .projects-v3-link svg { width: 15px; height: 15px; }
                .projects-v3-source {
                    width: 32px;
                    height: 32px;
                    flex: 0 0 auto;
                    display: grid;
                    place-items: center;
                    border: 1px solid #e5ddce;
                    border-radius: 50%;
                    background: #fffaf0;
                }
                @media (max-width: 900px) {
                    .projects-v3-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; }
                }
                @media (max-width: 860px) {
                    .projects-v3-nav-links { display: none; }
                    .projects-v3-nav-toggle {
                        width: 40px;
                        height: 40px;
                        display: grid;
                        place-items: center;
                        border: 0;
                        border-radius: 50%;
                        background: transparent;
                        color: #292a27;
                        cursor: pointer;
                    }
                    .projects-v3-nav-toggle:hover { background: rgba(41,42,39,.07); }
                    .projects-v3-mobile-menu {
                        position: absolute;
                        top: calc(100% + 9px);
                        left: 0;
                        right: 0;
                        display: flex;
                        flex-direction: column;
                        gap: 4px;
                        padding: 10px;
                        border: 1px solid rgba(49,45,38,.1);
                        border-radius: 20px;
                        background: rgba(250,248,243,.98);
                        box-shadow: 0 14px 32px rgba(55,46,34,.14);
                        backdrop-filter: blur(16px);
                    }
                    .projects-v3-mobile-menu a {
                        padding: 12px 14px;
                        border-radius: 12px;
                        color: #4a4943;
                        font-family: 'Clash', Switzer, Arial, sans-serif;
                        font-size: 11px;
                        font-weight: 800;
                        letter-spacing: .1em;
                        text-decoration: none;
                        text-transform: uppercase;
                    }
                    .projects-v3-mobile-menu a[aria-current="page"] {
                        background: #20211f;
                        color: #f4d03f;
                    }
                }
                @media (max-width: 580px) {
                    .projects-v3-content { width: min(100% - 32px, 420px); padding-top: 57px; padding-bottom: 64px; }
                    .projects-v3-heading {
                        font-size: clamp(46px, 12.4vw, 82px);
                        line-height: .98;
                        letter-spacing: -.05em;
                    }
                    .projects-v3-grid { grid-template-columns: 1fr; gap: 19px; margin-top: 35px; }
                    .projects-v3-art { min-height: 170px; }
                    .projects-v3-art-icon { width: 64px; height: 64px; border-radius: 20px; }
                    .projects-v3-art-icon svg { width: 28px; height: 28px; }
                    .projects-v3-card-body { padding: 20px; }
                    .projects-v3-card h2 { font-size: 19px; }
                    .projects-v3-description {
                        height: auto;
                        min-height: 0;
                        margin: 12px 0 16px;
                        font-size: 12px;
                        line-height: 1.45;
                        -webkit-line-clamp: 4;
                        line-clamp: 4;
                    }
                    .projects-v3-tags { min-height: 0; gap: 5px; }
                    .projects-v3-tag { padding: 5px 7px; font-size: 9px; }
                }
            `}</style>

            <section className="projects-v3-content" id="projects">
                <header>
                    <h1 className="projects-v3-heading">Clan <em>Projects</em></h1>
                    <p className="projects-v3-intro">
                        <Sparkles size={14} aria-hidden="true" />
                        <span>Built by the clan, shared with the world</span>
                    </p>
                </header>

                <div className="projects-v3-grid">
                    {projects.map((project, index) => {
                        const illustration = illustrationStyles[index % illustrationStyles.length];
                        const liveLink = project.link && project.link !== '#';

                        return (
                            <article className="projects-v3-card" key={project.title}>
                                <div
                                    className="projects-v3-art"
                                    style={{
                                        background: `radial-gradient(ellipse at 28% 18%, #fff8ed80 0%, transparent 60%), ${illustration.background}`,
                                        '--art-accent': illustration.accent,
                                    } as React.CSSProperties}
                                    aria-hidden="true"
                                >
                                    <span className="projects-v3-art-index">{String(index + 1).padStart(2, '0')}</span>
                                    <div className="projects-v3-art-icon">
                                        <div>{project.icon}</div>
                                    </div>
                                </div>
                                <div className="projects-v3-card-body">
                                    <h2>{project.title}</h2>
                                    <p className="projects-v3-description">{project.description}</p>
                                    <div className="projects-v3-card-meta">
                                        <div className="projects-v3-tags" aria-label="Technology stack">
                                            {project.tags.map((tag) => (
                                                <span className="projects-v3-tag" key={tag}>{tag}</span>
                                            ))}
                                        </div>
                                        <div className="projects-v3-links">
                                            {liveLink && (
                                                <a className="projects-v3-link" href={project.link} target="_blank" rel="noopener noreferrer">
                                                    Visit project <ArrowUpRight aria-hidden="true" />
                                                </a>
                                            )}
                                        </div>
                                        <a
                                            className="projects-v3-link projects-v3-source"
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title={`View ${project.title} on GitHub`}
                                            aria-label={`View ${project.title} on GitHub`}
                                        >
                                            <Github aria-hidden="true" />
                                        </a>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
        </>
    );
}