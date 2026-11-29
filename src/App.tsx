/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useRef} from 'react';
import {WORKSTATION_MARKUP} from './workstationMarkup';

let workstationBootstrapped = false;

function loadClassicScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-workstation-src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.dataset.workstationSrc = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

export default function App() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || workstationBootstrapped) return;
    workstationBootstrapped = true;

    el.innerHTML = WORKSTATION_MARKUP;

    const baseUrl = import.meta.env.BASE_URL || '/';
    loadClassicScript(`${baseUrl}workstation-core.js`)
      .then(() => loadClassicScript(`${baseUrl}workstation-miro.js`))
      .catch((err) => {
        console.error('Workstation script initialization failed:', err);
      });
  }, []);

  return <div ref={containerRef} id="workstation-host" />;
}
