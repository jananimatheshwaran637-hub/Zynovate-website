import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const containerRef = useRef(null);
  const [display, setDisplay] = useState('0');
  const numericTarget = Number(value || 0);
  const isFloat = !Number.isInteger(numericTarget);

  useEffect(() => {
    const obj = { val: 0 };
    const anim = gsap.to(obj, {
      val: numericTarget,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 88%',
        once: true,
      },
      onUpdate: () => {
        if (isFloat) {
          setDisplay(obj.val.toFixed(1));
        } else {
          setDisplay(Math.round(obj.val).toLocaleString('en-IN'));
        }
      },
    });
    return () => anim.kill();
  }, [numericTarget, isFloat]);

  return (
    <span ref={containerRef} className="tabular-nums">
      {prefix}{display}{suffix}
    </span>
  );
}
