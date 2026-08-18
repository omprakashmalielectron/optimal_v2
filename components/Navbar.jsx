export default function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <a href="/" className="brand">
                    <span className="brand-mark">O</span>

                    <span className="brand-text">
                        <strong>OPTIMAL</strong>
                        <small>OFFICE PROCUREMENT · PUNE</small>
                    </span>
                </a>

                <nav className="nav-links">
                    <a href="#services">Services</a>
                    <a href="#advantage">Why Optimal</a>
                    <a href="#how-it-works">How It Works</a>
                    <a href="#about">About</a>
                </nav>

                <a href="#contact" className="nav-cta">
                    Get Bulk Pricing
                </a>
            </div>
        </header>
    );
}