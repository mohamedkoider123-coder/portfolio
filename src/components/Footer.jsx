export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>&copy; {new Date().getFullYear()} Mohamed Khodeir. Built with React and Vite.</p>
        <a href="#top" className="footer-top">
          Back to top <i className="fa-solid fa-arrow-up" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
