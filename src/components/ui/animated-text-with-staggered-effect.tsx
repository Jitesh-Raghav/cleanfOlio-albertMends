import type { CSSProperties } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  baseDelay?: number;
  spaceClassName?: string;
}

const getAnimationDelay = (index: number, baseDelay: number) => {
  let delay = baseDelay;

  if ((index + 1) % 7 === 0) {
    delay -= 1000;
  } else if ((index + 1) % 5 === 0) {
    delay -= 500;
  } else if ((index + 1) % 3 === 0) {
    delay -= 250;
  }

  return `${delay}ms`;
};

export default function AnimatedText({
  text,
  className = "",
  baseDelay = 0,
  spaceClassName = "mx-2",
}: AnimatedTextProps) {
  return (
    <span className={`inline-flex ${className}`} aria-hidden="true">
      {text.split("").map((character, index) => {
        if (character === " ") {
          return <span key={`${character}-${index}`} className={spaceClassName} />;
        }

        const style = {
          animationDelay: getAnimationDelay(index, baseDelay),
        } as CSSProperties;

        return (
          <span
            key={`${character}-${index}`}
            className="m-0 [animation:fontSkew_2000ms_steps(1,end)_infinite,fontScale_1000ms_steps(1,end)_infinite]"
            style={style}
          >
            {character}
          </span>
        );
      })}
    </span>
  );
}
