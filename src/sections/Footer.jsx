import { resumeData } from '../constants/resumeData.js';

const Footer = () => (
    <footer className="site-footer" id="site-footer">
        <div className="site-shell footer-inner" id="contact">
            <div>
                <h2 className="section-title">Contact</h2>
                <a className="text-link footer-email" href={`mailto:${resumeData.email}`}>{resumeData.email}</a>
            </div>
            <nav className="footer-nav" aria-label="Contact and profile links">
                <a href="https://github.com/Sumanthreddy4620">GitHub</a>
                <a href="https://www.linkedin.com/in/sumanthreddykasireddy/">LinkedIn</a>
                <a href={resumeData.resumePath} target="_blank" rel="noreferrer">Résumé <span className="file-type">PDF</span></a>
            </nav>
        </div>
    </footer>
);

export default Footer;
