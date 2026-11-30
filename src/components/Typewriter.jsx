import { useEffect, useState } from "react";

const ROLES = ["Software Engineer", "ML/AI Engineer", "UI/UX Designer"];

export default function Typewriter({ text = ROLES }) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(text[0] || "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!text.length) return;

    const word = text[index % text.length];

    if (!deleting && display === word) {
      const timer = setTimeout(() => setDeleting(true), 1400);
      return () => clearTimeout(timer);
    }

    if (deleting && display === "") {
      const nextIndex = (index + 1) % text.length;
      setDeleting(false);
      setIndex(nextIndex);
      setDisplay(text[nextIndex].slice(0, 1));
      return;
    }

    const timer = setTimeout(() => {
      setDisplay((current) =>
        deleting
          ? current.slice(0, -1)
          : word.slice(0, current.length + 1)
      );
    }, deleting ? 40 : 60);

    return () => clearTimeout(timer);
  }, [display, deleting, index, text]);

  return <span className="about-typewriter">{display}</span>;
}
