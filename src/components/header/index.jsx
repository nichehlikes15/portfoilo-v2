'use client'

import { forwardRef, useState, useEffect } from 'react';
import styles from './style.module.scss';
import Magnetic from '../magnetic';
import Nav from './nav';
import { AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const Header = forwardRef(function HeaderComponent(props, ref) {
  const [isActive, setIsActive] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (isActive) setIsActive(false);
  }, [pathname]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.text}>PORTFOLIO</div>

        <div className={styles.menu}>
          <Magnetic>
            <div
              className={`${styles.burger} ${isActive ? styles.burgerActive : ''}`}
              onClick={() => setIsActive(!isActive)}
            >
              <div ref={ref} className={styles.bounds}></div>
            </div>
          </Magnetic>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {isActive && <Nav />}
      </AnimatePresence>
    </>
  );
});

export default Header;