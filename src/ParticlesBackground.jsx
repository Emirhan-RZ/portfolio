import { useEffect, useRef } from 'react';

const ParticlesBackground = () => {
  const canvasRef = useRef(null);

  // İkon Çizimleri (Yeni ikonlar eklendi: Kalkan, Wifi, Telefon, Dünya)
  const ICON_PATHS = {
    Code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
    Database: 'M12 4a8 3 0 010 6 8 3 0 010-6z M12 10a8 3 0 010 6 8 3 0 010-6z M12 16a8 3 0 010 6 8 3 0 010-6z',
    Server: 'M12 2a10 10 0 11-10 10 10 10 0 0110-10z M2 12h20 M2 16h20',
    Cloud: 'M18 10a6 6 0 010 12h-12a6 6 0 010-12z',
    Zap: 'M13 2l-2 8h8l-8 12 2-8h-8 8-12z',
    Terminal: 'M4 17l6-6-6-6 M12 19h8',
    Cpu: 'M4 4h16v16H4z M9 9h6v6H9z M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3',
    Shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    Wifi: 'M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01',
    Smartphone: 'M5 2h14a2 2 0 012 2v16a2 2 0 01-2 2H5a2 2 0 01-2-2V4a2 2 0 012-2zm7 16h.01',
    Globe: 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm-10-10h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z'
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const elements = [];
    const mouse = { x: null, y: null, radius: 150 };

    window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

    const handleClick = (e) => {
      for (let i = 0; i < 15; i++) {
        elements.push(new BaseElement(e.clientX, e.clientY, true, 'dot'));
      }
    };
    window.addEventListener('click', handleClick);

    class BaseElement {
      constructor(x, y, isPushed = false, type = 'dot', iconName = '') {
        this.x = x !== undefined ? x : Math.random() * canvas.width;
        this.y = y !== undefined ? y : Math.random() * canvas.height;
        
        const speedMultiplier = isPushed ? 3 : 0.5;
        this.vx = (Math.random() * 0.6 - 0.45) * speedMultiplier; 
        this.vy = (Math.random() - 0.5) * speedMultiplier;
        
        this.type = type;
        this.iconName = iconName;
        // İkonların opaklığını parlama ile dengeli olsun diye hafif artırdık
        this.baseOpacity = type === 'icon' ? 0.35 : 0.4;
        this.currentOpacity = this.baseOpacity;
        this.isPushed = isPushed;
      }

      drawDot() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.currentOpacity})`;
        ctx.fill();
      }

      drawIcon() {
        const path = ICON_PATHS[this.iconName];
        if (!path) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(1.3, 1.3); // İkonları bir tık daha büyüttük
        
        ctx.strokeStyle = `rgba(255, 51, 51, ${this.currentOpacity})`;
        
        // DEĞİŞİKLİK BURADA: Daha kalın ve dolgulu çizgi yapısı
        ctx.lineWidth = 2.5; 
        ctx.lineCap = 'round'; // Köşeleri yumuşatır
        ctx.lineJoin = 'round'; // Birleşim yerlerini yumuşatır

        // DEĞİŞİKLİK BURADA: İkonlara has Neon parlama efekti
        ctx.shadowColor = `rgba(255, 51, 51, ${this.currentOpacity * 2})`;
        ctx.shadowBlur = 12;

        ctx.stroke(new Path2D(path));
        ctx.restore();
      }

      draw() {
        if (this.type === 'dot') this.drawDot();
        else this.drawIcon();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < -50) this.x = canvas.width + 50;
        else if (this.x > canvas.width + 50) this.x = -50;
        
        if (this.y < -50) this.y = canvas.height + 50;
        else if (this.y > canvas.height + 50) this.y = -50;
      }
    }

    const initElements = () => {
      const dotCount = Math.min(70, Math.floor((canvas.width * canvas.height) / 20000));
      for (let i = 0; i < dotCount; i++) {
        elements.push(new BaseElement(undefined, undefined, false, 'dot'));
      }
      
      const iconTypes = Object.keys(ICON_PATHS);
      for (let i = 0; i < 28; i++) { // Sayıyı biraz daha artırdık
        const iconName = iconTypes[i % iconTypes.length];
        elements.push(new BaseElement(undefined, undefined, false, 'icon', iconName));
      }
    };
    initElements();

    const connectElements = () => {
      for (let i = 0; i < elements.length; i++) {
        for (let j = i + 1; j < elements.length; j++) {
          const dx = elements[i].x - elements[j].x;
          const dy = elements[i].y - elements[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 130) {
            const opacity = (1 - distance / 130) * 0.15;
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(elements[i].x, elements[i].y);
            ctx.lineTo(elements[j].x, elements[j].y);
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dxMouse = elements[i].x - mouse.x;
          const dyMouse = elements[i].y - mouse.y;
          const distanceMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

          if (distanceMouse < mouse.radius) {
            const opacityMouse = (1 - distanceMouse / mouse.radius) * 0.3;
            ctx.strokeStyle = elements[i].type === 'icon' ? `rgba(255, 51, 51, ${opacityMouse})` : `rgba(255, 255, 255, ${opacityMouse})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(elements[i].x, elements[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      elements.forEach(el => { el.update(); el.draw(); });
      connectElements();
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'none' }} />;
};

export default ParticlesBackground;