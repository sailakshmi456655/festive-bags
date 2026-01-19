export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-grid">
                {/* STORE LOCATIONS */}
                <div className="footer-col">
                    <h4>OUR STORE LOCATIONS</h4>

                    <p className="country">INDIA</p>
                    <p className="link">
                        Shop No.8, 32nd Avenue, NH 48, Sector 15 Part 2, Gurugram,
                        Haryana 122001
                    </p>

                    <p className="note">
                        Our Store is open from Wednesday to Monday and the timings are
                        12:00 p.m to 08:00 p.m. The store is closed on Tuesdays.
                    </p>

                    <p className="country">UAE</p>
                    <p className="link">Wafi City, Dubai, United Arab Emirates</p>
                    <p className="link">Yas mall, Abu Dhabi, United Arab Emirates</p>
                </div>

                {/* BAGS */}
                <div className="footer-col">
                    <h4>BAGS</h4>
                    <p>Laptop Bags</p>
                    <p>Backpacks</p>
                    <p>Crossbody Bags</p>
                    <p>Tote</p>
                </div>

                {/* ACCESSORIES */}
                <div className="footer-col">
                    <h4>ACCESSORIES</h4>
                    <p>Card Holders</p>
                    <p>Passport Holders</p>
                    <p>Laptop Sleeves</p>
                    <p>Key Chains</p>
                </div>

                {/* INFORMATION */}
                <div className="footer-col">
                    <h4>INFORMATION</h4>
                    <p>About Us</p>
                    <p>Bespoke</p>
                    <p>Contact Us</p>
                    <p>Blogging</p>
                    <p>Sitemap</p>
                    <p>Terms & Conditions</p>
                    <p>Shipping & Delivery Policy</p>
                    <p>Return Policy</p>
                    <p>Cancellations</p>
                </div>
            </div>
        </footer>
    );
}