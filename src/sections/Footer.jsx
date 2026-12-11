import '../styles/footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <span>© {new Date().getFullYear()} Mohamed Tarek</span>
                <a className="text-link" href="#top">Back to top <span aria-hidden="true">↑</span></a>
            </div>
        </footer>
    );
}
