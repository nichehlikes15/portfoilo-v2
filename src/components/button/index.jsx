import { motion } from "framer-motion";
import { useState } from "react";
import "./AboutUsButtonMotion.css";

export default function AboutUsButtonMotion({ onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      className="about-btn"
      onClick={onClick}
      initial={false}
      animate={isHovered ? "hover" : "rest"}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        className="about-btn__hover"
        variants={{
          rest: { scale: 40, opacity: 0 },
          hover: { scale: 40, opacity: 0 },
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />

      <motion.div
        className="about-btn__dot"
        variants={{
          rest: { scale: 1, backgroundColor: "#000000" },
          hover: { scale: 40, backgroundColor: "#0a00c1" },
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />

      <motion.p
        className="about-btn__title"
        variants={{
          rest: { x: 0, color: "#000000" },
          hover: { x: -25, color: "#ffffff" },
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        About us
      </motion.p>

      <div className="about-btn__arrowWrap" aria-hidden="true">
        <motion.div
          className="about-btn__arrow"
          variants={{
            rest: { x: 0 },
            hover: { x: -50 },
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M15.7071 8.70711C16.0976 8.31658 16.0976 7.68342 15.7071 7.29289L9.34315 0.928932C8.95262 0.538408 8.31946 0.538408 7.92893 0.928932C7.53841 1.31946 7.53841 1.95262 7.92893 2.34315L13.5858 8L7.92893 13.6569C7.53841 14.0474 7.53841 14.6805 7.92893 15.0711C8.31946 15.4616 8.95262 15.4616 9.34315 15.0711L15.7071 8.70711ZM0 9H15V7H0V9Z"
              fill="white"
            />
          </svg>
        </motion.div>
      </div>
    </motion.a>
  );
}