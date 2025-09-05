import React from "react";

const Footer: React.FC = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer" role="contentinfo" aria-label="Site footer">
            <div className="footer-inner">
                <div className="col about">
                    <h3 className="brand">Seasons Travels</h3>
                    <p className="tagline">
                        A trusted travel partner offering curated Umrah, Hajj and leisure tours across
                        Bangladesh and beyond. We focus on safe, comfortable journeys led by experienced guides.
                    </p>
                    <p className="short-more">
                        We are members of the national tour associations and committed to delivering
                        memorable travel experiences. <a href="#about">Learn more</a>
                    </p>
                </div>

                <nav className="col quick-menu" aria-label="Quick menu">
                    <h4>Quick menu</h4>
                    <ul>
                        <li><a href="#company">Company Overview</a></li>
                        <li><a href="#ceo">Message from CEO</a></li>
                        <li><a href="#umrah">Umrah packages</a></li>
                        <li><a href="#hajj">Hajj packages</a></li>
                        <li><a href="#visa">Visa services</a></li>
                        <li><a href="#tours">Tour packages</a></li>
                        <li><a href="#blog">Blog</a></li>
                        <li><a href="#contact">Contact us</a></li>
                    </ul>
                </nav>

                <div className="col contact" aria-label="Contact details">
                    <h4>Contact</h4>
                    <address>
                        Seasons Travels<br />
                        Tower A, 5th Floor (South Wing), 13 Bir Uttam Aminul Haque Sarak,<br />
                        Kemal Ataturk Ave, Dhaka 1213
                    </address>

                    <p className="phones">
                        <strong>Phone:</strong> <a href="tel:+8809648700700">+88 0964 870 0700</a>
                    </p>

                    <p className="emails">
                        <strong>Email:</strong>{" "}
                        <a href="mailto:info@seasonstravels.com">info@seasonstravels.com</a><br />
                        <strong>Website:</strong>{" "}
                        <a href="https://seasonstravels.example" target="_blank" rel="noopener noreferrer">
                            seasonstravels.example
                        </a>
                    </p>
                </div>

                <div className="col description">
                    <h4>About our service</h4>
                    <p>
                        Seasons Travels blends modern comforts with knowledgeable local guides to make every trip
                        enjoyable and worry-free. From pilgrimages to family vacations, our team handles
                        logistics so you can focus on making memories.
                    </p>
                </div>
            </div>

            <div className="footer-bottom">
                <p className="copyright">
                    &copy; {year} Seasons Travels. All rights reserved.
                </p>
                <ul className="policies" aria-label="Policies">
                    <li><a href="#disclaimer">Disclaimer</a></li>
                    <li><a href="#privacy">Privacy Policy</a></li>
                    <li><a href="#terms">Terms & Conditions</a></li>
                    <li><a href="#refund">Return & Refund</a></li>
                </ul>
            </div>

            <style>{`
                .site-footer {
                    background: #0f1724;
                    color: #e6eef8;
                    padding: 40px 20px;
                    font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
                    font-size: 14px;
                }
                .footer-inner {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 24px;
                    max-width: 1200px;
                    margin: 0 auto 24px;
                }
                .col h3, .col h4 {
                    margin: 0 0 8px;
                    color: #fff;
                }
                .brand {
                    font-size: 20px;
                    letter-spacing: 0.4px;
                }
                .tagline, .short-more, .description p {
                    color: #cbd8ea;
                    line-height: 1.5;
                    margin: 0 0 10px;
                }
                .quick-menu ul, .policies {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .quick-menu li {
                    margin-bottom: 8px;
                }
                a {
                    color: #a8d2ff;
                    text-decoration: none;
                }
                a:hover { text-decoration: underline; }
                address {
                    font-style: normal;
                    color: #cbd8ea;
                    line-height: 1.4;
                }
                .footer-bottom {
                    border-top: 1px solid rgba(255,255,255,0.06);
                    padding-top: 16px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    max-width: 1200px;
                    margin: 0 auto;
                    gap: 12px;
                    flex-wrap: wrap;
                }
                .policies {
                    display: flex;
                    gap: 12px;
                }
                .policies li { margin: 0; }
                @media (max-width: 880px) {
                    .footer-inner { grid-template-columns: repeat(2, 1fr); }
                }
                @media (max-width: 560px) {
                    .footer-inner { grid-template-columns: 1fr; }
                    .footer-bottom { flex-direction: column; align-items: flex-start; gap: 8px; }
                }
            `}</style>
        </footer>
    );
};

export default Footer;