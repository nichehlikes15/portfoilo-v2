'use client';
import { useEffect, useState, useRef } from 'react';
import styles from './style.module.scss';
import {
  motion,
  useMotionValue,
  useSpring,
  transform,
  animate
} from 'framer-motion';

export default function Index({ stickyElement }) {

  const [isHovered, setIsHovered] = useState(false);
  const cursor = useRef(null);
  const cursorSize = isHovered ? 60 : 15;

  const mouse = {
    x: useMotionValue(0),
    y: useMotionValue(0),
  };

  const scale = {
    x: useMotionValue(1),
    y: useMotionValue(1),
  };

  const opacity = useMotionValue(0);

  const smoothOptions = { damping: 20, stiffness: 300, mass: 0.5 };
  const smoothMouse = {
    x: useSpring(mouse.x, smoothOptions),
    y: useSpring(mouse.y, smoothOptions),
  };

  const rotate = (distance) => {
    const angle = Math.atan2(distance.y, distance.x);
    animate(cursor.current, { rotate: `${angle}rad` }, { duration: 0 });
  };

  const manageMouseMove = (e) => {
    const { clientX, clientY } = e;
    if (!stickyElement.current) return;

    const { left, top, width, height } =
      stickyElement.current.getBoundingClientRect();

    const center = {
      x: left + width / 2,
      y: top + height / 2,
    };

    const distance = {
      x: clientX - center.x,
      y: clientY - center.y,
    };

    if (isHovered) {
      const radius = Math.max(width, height) * 0.6;
      const distFromCenter = Math.hypot(distance.x, distance.y);

      // 👇 ONLY opacity logic added
      opacity.set(
        transform(distFromCenter, [0, radius], [1, 0], { clamp: true })
      );

      rotate(distance);

      const absDistance = Math.max(
        Math.abs(distance.x),
        Math.abs(distance.y)
      );

      scale.x.set(transform(absDistance, [0, height / 2], [1, 1.3]));
      scale.y.set(transform(absDistance, [0, width / 2], [1, 0.8]));

      mouse.x.set(center.x - cursorSize / 2 + distance.x * 0.1);
      mouse.y.set(center.y - cursorSize / 2 + distance.y * 0.1);
    } else {
      opacity.set(0);
      mouse.x.set(clientX - cursorSize / 2);
      mouse.y.set(clientY - cursorSize / 2);
    }
  };

  const manageMouseOver = () => {
    setIsHovered(true);
    animate(opacity, 1, { duration: 0.25 });
  };

  const manageMouseLeave = () => {
    setIsHovered(false);
    animate(opacity, 0, { duration: 0.25 });
    animate(cursor.current, { scaleX: 1, scaleY: 1 }, { duration: 0.1 });
  };

  useEffect(() => {
    const el = stickyElement.current;
    if (!el) return;

    el.addEventListener('mouseenter', manageMouseOver);
    el.addEventListener('mouseleave', manageMouseLeave);
    window.addEventListener('mousemove', manageMouseMove);

    return () => {
      el.removeEventListener('mouseenter', manageMouseOver);
      el.removeEventListener('mouseleave', manageMouseLeave);
      window.removeEventListener('mousemove', manageMouseMove);
    };
  }, [isHovered]);

  const template = ({ rotate, scaleX, scaleY }) =>
    `rotate(${rotate}) scaleX(${scaleX}) scaleY(${scaleY})`;

  return (
    <motion.div
      ref={cursor}
      className={styles.cursor}
      transformTemplate={template}
      style={{
        left: smoothMouse.x,
        top: smoothMouse.y,
        scaleX: scale.x,
        scaleY: scale.y,
        opacity,
      }}
      animate={{
        width: cursorSize,
        height: cursorSize,
      }}
    />
  );
}