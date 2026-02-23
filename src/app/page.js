'use client';
import styles from './page.module.scss'
import { useRef } from 'react';
import Header from '../components/header';
import StickyCursor from '../components/stickyCursor';
import Button from '../components/button';

export default function Home() {
  const stickyElement = useRef(null);

  const handleAboutClick = () => {
    console.log("About us clicked");
  };

  return (
    <main className={styles.main}>
      <Header ref={stickyElement} />

      <div className={styles.widget}>
        <Button onClick={handleAboutClick} />
      </div>

      <StickyCursor stickyElement={stickyElement} />
    </main>
  )
}