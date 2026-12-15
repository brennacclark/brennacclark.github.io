const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__text">
          © {new Date().getFullYear()} Brenna Clark. All rights reserved.
        </p>
        <p className="site-footer__text">
          Created with curiosity, love, magic and tea
        </p>
        <a
          className="footer-link"
          href="https://github.com/brennacclark/brennacclark.github.io"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fa-brands fa-github" aria-hidden="true"></i>
          Browse the code on GitHub
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
