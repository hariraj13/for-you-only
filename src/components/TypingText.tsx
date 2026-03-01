import { useState, useEffect, useRef } from "react";

interface TypingTextProps {
  lines: string[];
  typingSpeed?: number;
  pauseBetween?: number;
  onComplete?: () => void;
  className?: string;
  cursorClassName?: string;
}

export function TypingText({
  lines,
  typingSpeed = 45,
  pauseBetween = 900,
  onComplete,
  className = "",
  cursorClassName = "",
}: TypingTextProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true);
      setTimeout(() => onCompleteRef.current?.(), 600);
      return;
    }

    const line = lines[currentLine];

    if (currentChar <= line.length) {
      const timer = setTimeout(() => {
        setDisplayedLines((prev) => {
          const next = [...prev];
          next[currentLine] = line.slice(0, currentChar);
          return next;
        });
        setCurrentChar((c) => c + 1);
      }, typingSpeed);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, pauseBetween);
      return () => clearTimeout(timer);
    }
  }, [currentLine, currentChar, lines, typingSpeed, pauseBetween]);

  return (
    <div className={className}>
      {displayedLines.map((text, i) => (
        <div key={i} className="min-h-[1.4em]">
          {text}
          {i === currentLine && !done && (
            <span className={`cursor inline-block w-[2px] h-[1em] ml-0.5 align-middle ${cursorClassName}`}>|</span>
          )}
        </div>
      ))}
    </div>
  );
}
