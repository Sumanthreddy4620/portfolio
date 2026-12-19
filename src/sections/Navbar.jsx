import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../constants/index.js';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleRef = useRef(null);
    const closeMenu = () => setIsOpen(false);

    return (
        <header className="site-header" id="home" onKeyDown={event => {
            if (isOpen && event.key === 'Escape') {
                closeMenu();
                toggleRef.current?.focus();
            }
        }}>
            <a href="#main-content" className="skip-link" onClick={closeMenu}>Skip to content</a>
            <div className="site-shell site-header-inner">
                <a href="#home" className="site-name" onClick={closeMenu}>Sumanth Reddy Kasireddy</a>
                <button
                    ref={toggleRef}
                    className="site-menu-toggle"
                    type="button"
                    aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isOpen}
                    aria-controls="site-nav"
                    onClick={() => setIsOpen(open => !open)}
                >
                    {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
                </button>
                <nav id="site-nav" className={isOpen ? 'site-nav site-nav--open' : 'site-nav'} aria-label="Main navigation">
                    {navLinks.map(({ href, name }) => (
                        <a key={href} href={href} onClick={closeMenu}>{name}</a>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
