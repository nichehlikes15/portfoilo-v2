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

  // Close menu when path changes
  useEffect(() => {
    if (isActive) setIsActive(false);
  }, [pathname]);

  return (
    <>
      <div className={styles.header}>
        <Magnetic>
          <div
            className={`${styles.burger} ${isActive ? styles.burgerActive : ''}`}
            onClick={() => setIsActive(!isActive)}
          >
            <div ref={ref} className={styles.bounds}></div>
          </div>
        </Magnetic>
      </div>

      <AnimatePresence mode="wait">
        {isActive && <Nav />}
      </AnimatePresence>
    </>
  );
});

export default Header;