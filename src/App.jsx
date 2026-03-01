import "./App.css";
import ReactSvg from "../public/react.svg";
import AppwriteSvg from "../public/appwrite.svg";

function App() {
  return (
    <main className="page">
      <div className="container">
        <header className="header">
          <div className="logoRow">
            <img className="logo" src={ReactSvg} alt="React logo" />
            <span className="arrow">→</span>
            <img className="logo" src={AppwriteSvg} alt="Appwrite logo" />
          </div>

          <h1 className="title">John Kupchanko</h1>
          <p className="subtitle">
            Developer-focused marketing with a technical background.
          </p>
        </header>

        <section className="card">
          <h2 className="cardTitle">Why Appwrite</h2>
          <p className="paragraph">
            Appwrite feels built for people who want to get moving without
            fighting the setup. The docs are clear, the pieces make sense
            together, and it’s easy to go from testing to something real you can
            share. That first experience matters, and Appwrite gets it right.
          </p>
        </section>

        <footer className="footer">
          <a
            className="link"
            href="https://github.com/jkupchanko"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="link"
            href="https://www.linkedin.com/in/john-kupchanko/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="link"
            href="https://x.com/JKupchanko41535/"
            target="_blank"
            rel="noreferrer"
          >
            X
          </a>
        </footer>
      </div>
    </main>
  );
}

export default App;
