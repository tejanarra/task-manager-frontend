import { useEffect, useState } from "react";
import "@/shared/styles/footer.css";

interface FooterProps {
  theme: string;
}

const Footer: React.FC<FooterProps> = ({ theme }) => {
  const footerClasses = `${theme === "dark" ? "bg-black text-light" : "bg-light text-dark"}`;

  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const formatted = now.toLocaleString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      setDateTime(formatted);
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className={footerClasses}>
      <div className="container">
        <p className="footer-title mb-1">Task Manager - Your Productivity Companion</p>

        <p className="footer-datetime">{dateTime}</p>

        <p className="footer-contact">
          <a
            href="https://tejanarra.github.io/portfolio/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Suggestions / Get in touch?
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
