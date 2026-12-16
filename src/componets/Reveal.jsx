import React, { useEffect, useRef, useState } from "react";

const Reveal = ({
  children,
  as: Tag = "div",
  direction = "left",
  delay = 0,
  distance = 72,
  className = "",
  style,
  ...props
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const x =
    direction === "left" ? -distance : direction === "right" ? distance : 0;
  const y = direction === "up" ? distance : direction === "down" ? -distance : 0;

  return (
    <Tag
      ref={ref}
      className={["reveal", visible && "reveal--visible", className]
        .filter(Boolean)
        .join(" ")}
      style={{
        "--reveal-x": `${x}px`,
        "--reveal-y": `${y}px`,
        "--reveal-delay": `${delay}ms`,
        ...style,
      }}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
