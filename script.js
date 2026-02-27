/* ============================================================
   GRACE PORTFOLIO — script.js
   Revised & Enhanced Feature Set
   ============================================================ */

   'use strict';

   /* ============================================================
      1. SMART PAGE LOADER
      — Tracks real load progress, fades out elegantly
      ============================================================ */
   (function initLoader() {
     const loader = document.getElementById('loader');
     if (!loader) return;
   
     const loaderText = loader.querySelector('.loader-text');
     let progress = 0;
   
     // Simulate staged load progress
     const stages = [
       { pct: 20, delay: 200 },
       { pct: 55, delay: 500 },
       { pct: 80, delay: 900 },
       { pct: 100, delay: 1400 },
     ];
   
     stages.forEach(({ pct, delay }) => {
       setTimeout(() => {
         if (loaderText) loaderText.style.opacity = pct < 100 ? '0.6' : '1';
       }, delay);
     });
   
     window.addEventListener('load', () => {
       setTimeout(() => {
         loader.classList.add('hidden');
         document.body.style.overflow = '';
         triggerHeroAnimations();
       }, 1600);
     });
   
     document.body.style.overflow = 'hidden';
   })();
   
   /* ============================================================
      2. CUSTOM CURSOR — Dual-ring with magnetic attraction
      ============================================================ */
   (function initCursor() {
     const cursor = document.getElementById('cursor');
     const ring = document.getElementById('cursorRing');
     if (!cursor || !ring) return;
   
     let mx = window.innerWidth / 2;
     let my = window.innerHeight / 2;
     let rx = mx, ry = my;
     let isHovering = false;
   
     document.addEventListener('mousemove', e => {
       mx = e.clientX;
       my = e.clientY;
       cursor.style.left = mx + 'px';
       cursor.style.top = my + 'px';
     });
   
     // Smooth lagging ring animation
     (function animateRing() {
       const ease = isHovering ? 0.08 : 0.13;
       rx += (mx - rx) * ease;
       ry += (my - ry) * ease;
       ring.style.left = rx + 'px';
       ring.style.top = ry + 'px';
       requestAnimationFrame(animateRing);
     })();
   
     // Magnetic hover effect on interactive elements
     const magnetTargets = 'a, button, label, .skill-hex, .bento-card, .service-card, .stat-card, .masonry-item';
   
     document.addEventListener('mouseover', e => {
       const target = e.target.closest(magnetTargets);
       if (target) {
         isHovering = true;
         cursor.style.transform = 'translate(-50%,-50%) scale(1.8)';
         cursor.style.background = 'var(--accent2)';
         ring.style.width = '56px';
         ring.style.height = '56px';
         ring.style.borderColor = 'var(--accent2)';
         ring.style.opacity = '0.8';
       }
     });
   
     document.addEventListener('mouseout', e => {
       const target = e.target.closest(magnetTargets);
       if (target) {
         isHovering = false;
         cursor.style.transform = 'translate(-50%,-50%) scale(1)';
         cursor.style.background = 'var(--accent)';
         ring.style.width = '36px';
         ring.style.height = '36px';
         ring.style.borderColor = 'var(--accent)';
         ring.style.opacity = '0.6';
       }
     });
   
     // Click burst effect
     document.addEventListener('mousedown', () => {
       cursor.style.transform = 'translate(-50%,-50%) scale(0.6)';
       ring.style.transform = 'translate(-50%,-50%) scale(1.5)';
     });
   
     document.addEventListener('mouseup', () => {
       cursor.style.transform = 'translate(-50%,-50%) scale(1)';
       ring.style.transform = 'translate(-50%,-50%)';
     });
   })();
   
   /* ============================================================
      3. MULTI-ROLE TYPING EFFECT — Smoother, with cursor blink
      ============================================================ */
   (function initTyping() {
     const el = document.getElementById('typing');
     if (!el) return;
   
     const roles = [
       'Computer Science Student',
       'Full Stack Developer',
       'AI / ML Enthusiast',
       'CETA Scholar',
       'Problem Solver ✦',
     ];
   
     let roleIdx = 0;
     let charIdx = 0;
     let isDeleting = false;
     let isPaused = false;
   
     el.style.borderRight = '2px solid var(--accent)';
     el.style.paddingRight = '4px';
   
     // Cursor blink
     setInterval(() => {
       el.style.borderRightColor =
         el.style.borderRightColor === 'transparent'
           ? 'var(--accent)'
           : 'transparent';
     }, 530);
   
     function type() {
       if (isPaused) return;
   
       const current = roles[roleIdx];
   
       if (!isDeleting) {
         el.textContent = current.slice(0, charIdx + 1);
         charIdx++;
   
         if (charIdx === current.length) {
           isPaused = true;
           setTimeout(() => { isPaused = false; isDeleting = true; }, 2000);
         } else {
           setTimeout(type, 85 + Math.random() * 40); // Human-like variance
         }
       } else {
         el.textContent = current.slice(0, charIdx - 1);
         charIdx--;
   
         if (charIdx === 0) {
           isDeleting = false;
           roleIdx = (roleIdx + 1) % roles.length;
           setTimeout(type, 400);
         } else {
           setTimeout(type, 40);
         }
       }
     }
   
     setTimeout(type, 1000);
   })();
   
   /* ============================================================
      4. THEME TOGGLE — Persists across sessions with transitions
      ============================================================ */
   (function initTheme() {
     const btn = document.getElementById('themeToggle');
     if (!btn) return;
   
     // Add smooth color transition to whole page
     document.documentElement.style.transition = 'background 0.5s ease, color 0.5s ease';
   
     const saved = localStorage.getItem('grace-theme');
   
     if (saved === 'light') {
       document.body.classList.add('light');
       btn.textContent = '◑ Theme';
     }
   
     btn.addEventListener('click', () => {
       document.body.classList.toggle('light');
       const isLight = document.body.classList.contains('light');
       btn.textContent = isLight ? '◑ Theme' : '◐ Theme';
       localStorage.setItem('grace-theme', isLight ? 'light' : 'dark');
   
       // Ripple flash effect on toggle
       const flash = document.createElement('div');
       flash.style.cssText = `
         position:fixed;inset:0;background:${isLight ? '#faf9f5' : '#0a0a0f'};
         opacity:0.4;z-index:9999;pointer-events:none;
         animation:flashFade 0.4s ease forwards;
       `;
       if (!document.getElementById('flashStyle')) {
         const s = document.createElement('style');
         s.id = 'flashStyle';
         s.textContent = '@keyframes flashFade{to{opacity:0}}';
         document.head.appendChild(s);
       }
       document.body.appendChild(flash);
       setTimeout(() => flash.remove(), 400);
     });
   })();
   
   /* ============================================================
      5. SCROLL — Navbar scroll, progress bar, active nav links
      ============================================================ */
   (function initScroll() {
     const navbar = document.getElementById('navbar');
     const progressBar = document.getElementById('scrollProgress');
     const navLinks = document.querySelectorAll('nav a[href^="#"]');
   
     let ticking = false;
   
     window.addEventListener('scroll', () => {
       if (!ticking) {
         requestAnimationFrame(() => {
           const scrolled = window.scrollY;
           const total = document.body.scrollHeight - window.innerHeight;
   
           // Scroll progress bar
           if (progressBar) {
             progressBar.style.width = (scrolled / total * 100) + '%';
           }
   
           // Navbar style
           if (navbar) {
             navbar.classList.toggle('scrolled', scrolled > 60);
           }
   
           // Active nav link highlighting
           let current = '';
           document.querySelectorAll('section[id], div[id]').forEach(sec => {
             if (scrolled >= sec.offsetTop - 200) {
               current = sec.getAttribute('id');
             }
           });
   
           navLinks.forEach(link => {
             link.classList.remove('active');
             if (link.getAttribute('href') === '#' + current) {
               link.classList.add('active');
             }
           });
   
           ticking = false;
         });
         ticking = true;
       }
     });
   
     // Smooth scroll with page transition fade
     navLinks.forEach(link => {
       link.addEventListener('click', e => {
         e.preventDefault();
         const target = document.querySelector(link.getAttribute('href'));
         if (!target) return;
   
         target.scrollIntoView({ behavior: 'smooth', block: 'start' });
       });
     });
   })();
   
   /* ============================================================
      6. REVEAL ON SCROLL — Staggered children, multiple directions
      ============================================================ */
   (function initReveal() {
     // Add delay to child cards/items for stagger effect
     document.querySelectorAll('.bento-grid, .about-stats, .timeline-items, .skills-grid').forEach(parent => {
       [...parent.children].forEach((child, i) => {
         child.style.transitionDelay = (i * 0.12) + 's';
         if (!child.classList.contains('reveal')) child.classList.add('reveal');
       });
     });
   
     const observer = new IntersectionObserver(entries => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           entry.target.classList.add('visible');
         }
       });
     }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
   
     document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
   })();
   
   /* ============================================================
      7. ANIMATED COUNTERS — Eased count-up with formatting
      ============================================================ */
   (function initCounters() {
     const counters = document.querySelectorAll('[data-target]');
     if (!counters.length) return;
   
     function easeOutQuad(t) { return t * (2 - t); }
   
     const observer = new IntersectionObserver(entries => {
       entries.forEach(entry => {
         if (!entry.isIntersecting) return;
         const el = entry.target;
         const target = parseInt(el.dataset.target, 10);
         const duration = 1500;
         const start = performance.now();
   
         function update(now) {
           const elapsed = now - start;
           const progress = Math.min(elapsed / duration, 1);
           const eased = easeOutQuad(progress);
           el.textContent = Math.floor(eased * target) + '+';
           if (progress < 1) requestAnimationFrame(update);
           else el.textContent = target + '+';
         }
   
         requestAnimationFrame(update);
         observer.unobserve(el);
       });
     }, { threshold: 0.5 });
   
     counters.forEach(c => observer.observe(c));
   })();
   
   /* ============================================================
      8. SKILL BARS — Animated fill with delay
      ============================================================ */
   (function initSkillBars() {
     const fills = document.querySelectorAll('.skill-fill');
     if (!fills.length) return;
   
     const observer = new IntersectionObserver(entries => {
       entries.forEach(entry => {
         if (!entry.isIntersecting) return;
         const el = entry.target;
         const match = el.parentElement?.parentElement?.nextElementSibling?.textContent?.trim();
         // Extract width from inline style or data attribute
         const styleText = el.getAttribute('style') || '';
         const wMatch = styleText.match(/--w:([\d.]+)/);
         const w = wMatch ? parseFloat(wMatch[1]) : 0.8;
   
         setTimeout(() => {
           el.style.transform = `scaleX(${w})`;
         }, 200);
   
         observer.unobserve(el);
       });
     }, { threshold: 0.3 });
   
     fills.forEach(f => observer.observe(f));
   })();
   
   /* ============================================================
      9. PROFILE PHOTO — Upload, delete, persist in localStorage
      ============================================================ */
   (function initProfile() {
     const profileImg = document.getElementById('profileImg') || document.getElementById('profilePreview');
     if (!profileImg) return;
   
     // Load saved image
     const saved = localStorage.getItem('grace-profile-img');
     if (saved) profileImg.src = saved;
   
     // Click to upload
     profileImg.addEventListener('click', () => {
       const inp = document.createElement('input');
       inp.type = 'file';
       inp.accept = 'image/*';
   
       inp.addEventListener('change', () => {
         const file = inp.files[0];
         if (!file) return;
   
         const reader = new FileReader();
         reader.onload = e => {
           // Animate swap
           profileImg.style.opacity = '0';
           profileImg.style.transform = 'scale(0.8)';
           profileImg.style.transition = 'all 0.3s ease';
   
           setTimeout(() => {
             profileImg.src = e.target.result;
             profileImg.style.opacity = '1';
             profileImg.style.transform = 'scale(1)';
             localStorage.setItem('grace-profile-img', e.target.result);
           }, 300);
         };
         reader.readAsDataURL(file);
       });
   
       inp.click();
     });
   
     // Upload button (if exists separately)
     const uploadBtn = document.getElementById('uploadProfile');
     if (uploadBtn) {
       uploadBtn.addEventListener('change', function () {
         const file = this.files[0];
         if (!file) return;
         const reader = new FileReader();
         reader.onload = e => {
           profileImg.src = e.target.result;
           localStorage.setItem('grace-profile-img', e.target.result);
         };
         reader.readAsDataURL(file);
       });
     }
   
     // Delete button
     const deleteBtn = document.getElementById('deleteProfile');
     if (deleteBtn) {
       deleteBtn.addEventListener('click', () => {
         profileImg.src = 'pic.jpg';
         localStorage.removeItem('grace-profile-img');
       });
     }
   })();
   
   /* ============================================================
      10. PROJECT IMAGE UPLOADS — With preview + delete button
      ============================================================ */
   (function initProjectUploads() {
     function setupUpload(inputId, containerId) {
       const input = document.getElementById(inputId);
       const container = document.getElementById(containerId);
       if (!input || !container) return;
   
       // Load persisted images
       const saved = JSON.parse(localStorage.getItem('grace-proj-' + inputId) || '[]');
       saved.forEach(src => addImageToContainer(src, container, inputId));
   
       input.addEventListener('change', () => {
         [...input.files].forEach(file => {
           const reader = new FileReader();
           reader.onload = e => {
             addImageToContainer(e.target.result, container, inputId);
   
             // Persist
             const existing = JSON.parse(localStorage.getItem('grace-proj-' + inputId) || '[]');
             existing.push(e.target.result);
             localStorage.setItem('grace-proj-' + inputId, JSON.stringify(existing));
           };
           reader.readAsDataURL(file);
         });
         input.value = '';
       });
     }
   
     function addImageToContainer(src, container, inputId) {
       const wrapper = document.createElement('div');
       wrapper.style.cssText = 'position:relative;display:inline-block;';
   
       const img = document.createElement('img');
       img.src = src;
       img.style.cssText = 'width:80px;height:60px;object-fit:cover;border:1px solid var(--border);cursor:pointer;';
   
       // Click to open lightbox
       img.addEventListener('click', () => openLightbox(src));
   
       const del = document.createElement('button');
       del.textContent = '✕';
       del.style.cssText = `
         position:absolute;top:2px;right:2px;
         background:rgba(0,0,0,0.7);color:#fff;
         border:none;width:16px;height:16px;
         font-size:9px;cursor:pointer;
         display:flex;align-items:center;justify-content:center;
         opacity:0;transition:opacity 0.2s;
       `;
       del.addEventListener('click', e => {
         e.stopPropagation();
         wrapper.style.transition = 'all 0.3s';
         wrapper.style.opacity = '0';
         wrapper.style.transform = 'scale(0.7)';
         setTimeout(() => {
           wrapper.remove();
           // Remove from storage
           const existing = JSON.parse(localStorage.getItem('grace-proj-' + inputId) || '[]');
           const updated = existing.filter(s => s !== src);
           localStorage.setItem('grace-proj-' + inputId, JSON.stringify(updated));
         }, 300);
       });
   
       wrapper.addEventListener('mouseenter', () => del.style.opacity = '1');
       wrapper.addEventListener('mouseleave', () => del.style.opacity = '0');
   
       wrapper.appendChild(img);
       wrapper.appendChild(del);
       container.appendChild(wrapper);
     }
   
     setupUpload('uploadSaas', 'saasImgs');
     setupUpload('uploadWorkout', 'workoutImgs');
     setupUpload('uploadCert', 'certImgs');
   
     // Also support old IDs
     setupUpload('uploadSaas', 'saasImages');
     setupUpload('uploadWorkout', 'workoutImages');
     setupUpload('uploadCert', 'certImages');
   })();
   
   /* ============================================================
      11. GALLERY — Masonry upload + persistent + lightbox
      ============================================================ */
   function openLightbox(src) {
     const lb = document.getElementById('lightbox');
     const lbImg = document.getElementById('lightboxImg');
     if (!lb || !lbImg) return;
     lbImg.src = src;
     lb.classList.add('active');
     document.body.style.overflow = 'hidden';
   }
   
   (function initGallery() {
     const grid = document.getElementById('masonryGrid');
     const galleryInput = document.getElementById('galleryUpload');
     const lb = document.getElementById('lightbox');
     const lbClose = document.getElementById('lightboxClose');
   
     // Lightbox controls
     if (lb) {
       if (lbClose) lbClose.addEventListener('click', closeLightbox);
       lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
       document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
     }
   
     function closeLightbox() {
       if (lb) lb.classList.remove('active');
       document.body.style.overflow = '';
     }
   
     // Make existing gallery images clickable
     document.querySelectorAll('.masonry-item img').forEach(img => {
       img.addEventListener('click', () => openLightbox(img.src));
     });
   
     if (!galleryInput || !grid) return;
   
     // Load persisted gallery
     const saved = JSON.parse(localStorage.getItem('grace-gallery') || '[]');
     saved.forEach(src => addGalleryItem(src));
   
     galleryInput.addEventListener('change', () => {
       [...galleryInput.files].forEach(file => {
         const reader = new FileReader();
         reader.onload = e => {
           addGalleryItem(e.target.result);
           const existing = JSON.parse(localStorage.getItem('grace-gallery') || '[]');
           existing.push(e.target.result);
           localStorage.setItem('grace-gallery', JSON.stringify(existing));
         };
         reader.readAsDataURL(file);
       });
       galleryInput.value = '';
     });
   
     function addGalleryItem(src) {
       const div = document.createElement('div');
       div.className = 'masonry-item reveal';
       div.style.animation = 'fadeUp 0.5s ease both';
   
       const img = document.createElement('img');
       img.src = src;
   
       const overlay = document.createElement('div');
       overlay.className = 'item-overlay';
       overlay.innerHTML = '<span>🔍</span>';
   
       div.appendChild(img);
       div.appendChild(overlay);
       grid.appendChild(div);
   
       div.addEventListener('click', () => openLightbox(src));
   
       // Trigger reveal
       setTimeout(() => div.classList.add('visible'), 50);
     }
   })();
   
   /* ============================================================
      12. LIGHTBOX KEYBOARD NAVIGATION — Arrow keys
      ============================================================ */
   (function initLightboxNav() {
     const lb = document.getElementById('lightbox');
     const lbImg = document.getElementById('lightboxImg');
     if (!lb || !lbImg) return;
   
     let allImages = [];
     let currentIdx = 0;
   
     lb.addEventListener('click', () => {
       // Refresh list every time lightbox opens
       allImages = [...document.querySelectorAll('.masonry-item img, .project-imgs img')].map(i => i.src);
       currentIdx = allImages.indexOf(lbImg.src);
     });
   
     document.addEventListener('keydown', e => {
       if (!lb.classList.contains('active')) return;
       allImages = [...document.querySelectorAll('.masonry-item img, .project-imgs img')].map(i => i.src);
   
       if (e.key === 'ArrowRight') {
         currentIdx = (currentIdx + 1) % allImages.length;
         lbImg.style.opacity = '0';
         setTimeout(() => { lbImg.src = allImages[currentIdx]; lbImg.style.opacity = '1'; }, 200);
       }
       if (e.key === 'ArrowLeft') {
         currentIdx = (currentIdx - 1 + allImages.length) % allImages.length;
         lbImg.style.opacity = '0';
         setTimeout(() => { lbImg.src = allImages[currentIdx]; lbImg.style.opacity = '1'; }, 200);
       }
     });
   
     lbImg.style.transition = 'opacity 0.2s ease';
   })();
   
   /* ============================================================
      13. SMART CHAT WIDGET — Keyword AI with typing indicator
      ============================================================ */
   (function initChat() {
     const fab = document.getElementById('chatFab');
     const panel = document.getElementById('chatPanel');
     const closeBtn = document.getElementById('chatClose');
     const input = document.getElementById('chatInput');
     const sendBtn = document.getElementById('chatSend');
     const msgs = document.getElementById('chatMsgs');
   
     if (!fab || !panel) return;
   
     let isOpen = false;
     let msgCount = 0;
   
     fab.addEventListener('click', () => {
       isOpen = !isOpen;
       panel.classList.toggle('open', isOpen);
       fab.textContent = isOpen ? '✕' : '💬';
       if (isOpen && input) setTimeout(() => input.focus(), 300);
     });
   
     if (closeBtn) closeBtn.addEventListener('click', () => {
       isOpen = false;
       panel.classList.remove('open');
       fab.textContent = '💬';
     });
   
     const knowledge = [
       { keys: ['hello', 'hi', 'hey', 'sup'], reply: "Hey! 👋 I'm Grace's AI assistant. Ask me about her skills, projects, experience, or how to reach her!" },
       { keys: ['skill', 'know', 'tech', 'stack', 'language'], reply: "Grace is skilled in: JavaScript (85%), Python (75%), AI/ML (70%), React (72%), CSS (90%), and SQL (65%). She's always learning more! 📚" },
       { keys: ['project', 'work', 'built', 'portfolio', 'saas'], reply: "Grace has built: 🤖 AI SaaS Platform, 🏋️ Workout AI Tracker (computer vision), and 📜 a Certification System. Check them out in the Projects section!" },
       { keys: ['experience', 'intern', 'job', 'work history', 'freelance'], reply: "Grace has been a Web Developer Intern (2024), Freelance Developer (2025), and is now building AI-integrated web apps full-time!" },
       { keys: ['contact', 'email', 'reach', 'hire', 'available'], reply: "You can reach Grace via: 💼 LinkedIn, 🐙 GitHub, or ✉️ grace@email.com. She's open to exciting opportunities!" },
       { keys: ['ai', 'machine learning', 'ml', 'neural', 'tensorflow'], reply: "Grace loves AI! She has 70% proficiency in AI/ML and has used TensorFlow, OpenCV, and LLM APIs in her projects. 🤖" },
       { keys: ['study', 'school', 'college', 'university', 'degree', 'cs', 'computer science'], reply: "Grace is a Computer Science student under the CETA program, constantly building and experimenting with new tech!" },
       { keys: ['age', 'from', 'location', 'country', 'where'], reply: "Grace is a passionate CS student and developer. Check the About section for more details!" },
       { keys: ['thanks', 'thank you', 'awesome', 'cool', 'nice', 'great'], reply: "You're welcome! 😊 Grace appreciates the kind words. Feel free to ask anything else!" },
     ];
   
     function getBotReply(text) {
       const lower = text.toLowerCase();
       for (const { keys, reply } of knowledge) {
         if (keys.some(k => lower.includes(k))) return reply;
       }
       return "Hmm, I'm not sure about that! 🤔 For specific questions, reach Grace directly at grace@email.com — she replies fast!";
     }
   
     function addMsg(text, type) {
       const div = document.createElement('div');
       div.className = `msg ${type}`;
       div.textContent = text;
       div.style.animation = 'fadeUp 0.3s ease both';
       msgs.appendChild(div);
       msgs.scrollTop = msgs.scrollHeight;
       msgCount++;
     }
   
     function showTypingIndicator() {
       const div = document.createElement('div');
       div.className = 'msg bot';
       div.id = 'typingIndicator';
       div.textContent = '...';
       div.style.fontStyle = 'italic';
       div.style.color = 'var(--muted)';
       msgs.appendChild(div);
       msgs.scrollTop = msgs.scrollHeight;
     }
   
     function removeTypingIndicator() {
       const ind = document.getElementById('typingIndicator');
       if (ind) ind.remove();
     }
   
     function sendMessage() {
       const val = input.value.trim();
       if (!val) return;
   
       addMsg(val, 'user');
       input.value = '';
   
       showTypingIndicator();
   
       // Simulate realistic reply delay
       const delay = 600 + Math.random() * 600;
       setTimeout(() => {
         removeTypingIndicator();
         addMsg(getBotReply(val), 'bot');
       }, delay);
     }
   
     if (sendBtn) sendBtn.addEventListener('click', sendMessage);
     if (input) input.addEventListener('keydown', e => {
       if (e.key === 'Enter' && !e.shiftKey) {
         e.preventDefault();
         sendMessage();
       }
     });
   })();
   
   /* ============================================================
      14. CONTACT FORM — Validation + animated success state
      ============================================================ */
   (function initContactForm() {
     const form = document.getElementById('contactForm');
     if (!form) return;
   
     form.addEventListener('submit', e => {
       e.preventDefault();
   
       const inputs = form.querySelectorAll('input, textarea');
       let valid = true;
   
       inputs.forEach(inp => {
         if (!inp.value.trim()) {
           inp.style.borderColor = '#f87171';
           inp.style.animation = 'shake 0.3s ease';
           valid = false;
           setTimeout(() => { inp.style.borderColor = ''; inp.style.animation = ''; }, 1000);
         }
       });
   
       if (!valid) return;
   
       const btn = form.querySelector('.btn-submit');
       const original = btn.textContent;
   
       // Loading state
       btn.textContent = 'Sending...';
       btn.disabled = true;
       btn.style.opacity = '0.7';
   
       setTimeout(() => {
         btn.textContent = '✓ Message Sent!';
         btn.style.background = '#4ade80';
         btn.style.opacity = '1';
   
         // Clear form with stagger
         inputs.forEach((inp, i) => {
           setTimeout(() => {
             inp.style.transition = 'opacity 0.3s';
             inp.style.opacity = '0.4';
             inp.value = '';
             setTimeout(() => inp.style.opacity = '1', 400);
           }, i * 100);
         });
   
         setTimeout(() => {
           btn.textContent = original;
           btn.style.background = '';
           btn.disabled = false;
         }, 3500);
       }, 1200);
     });
   
     // Add shake animation style
     if (!document.getElementById('shakeStyle')) {
       const s = document.createElement('style');
       s.id = 'shakeStyle';
       s.textContent = `
         @keyframes shake {
           0%,100%{transform:translateX(0)}
           20%{transform:translateX(-6px)}
           40%{transform:translateX(6px)}
           60%{transform:translateX(-4px)}
           80%{transform:translateX(4px)}
         }
       `;
       document.head.appendChild(s);
     }
   })();
   
   /* ============================================================
      15. SERVICES CAROUSEL — Drag + auto-scroll + snap
      ============================================================ */
   (function initServicesCarousel() {
     const track = document.getElementById('servicesTrack');
     if (!track) return;
   
     let isDragging = false;
     let startX, scrollLeft;
     let autoInterval;
   
     function startAuto() {
       autoInterval = setInterval(() => {
         track.scrollBy({ left: 320, behavior: 'smooth' });
         // Reset to start when reaching end
         if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
           setTimeout(() => track.scrollTo({ left: 0, behavior: 'smooth' }), 600);
         }
       }, 4000);
     }
   
     function stopAuto() { clearInterval(autoInterval); }
   
     startAuto();
   
     track.addEventListener('mouseenter', stopAuto);
     track.addEventListener('mouseleave', startAuto);
   
     track.addEventListener('mousedown', e => {
       isDragging = true;
       startX = e.pageX - track.offsetLeft;
       scrollLeft = track.scrollLeft;
       track.style.cursor = 'grabbing';
       stopAuto();
     });
   
     window.addEventListener('mouseup', () => {
       if (isDragging) {
         isDragging = false;
         track.style.cursor = '';
         startAuto();
       }
     });
   
     track.addEventListener('mousemove', e => {
       if (!isDragging) return;
       e.preventDefault();
       const x = e.pageX - track.offsetLeft;
       track.scrollLeft = scrollLeft - (x - startX);
     });
   
     // Touch support
     let touchStartX = 0;
     track.addEventListener('touchstart', e => {
       touchStartX = e.touches[0].clientX;
       stopAuto();
     }, { passive: true });
   
     track.addEventListener('touchend', e => {
       const diff = e.changedTouches[0].clientX - touchStartX;
       track.scrollBy({ left: diff > 0 ? -300 : 300, behavior: 'smooth' });
       startAuto();
     }, { passive: true });
   })();
   
   /* ============================================================
      16. TIMELINE DOTS — Toggle checked state
      ============================================================ */
   (function initTimelineDots() {
     document.querySelectorAll('.timeline-dot').forEach(dot => {
       dot.addEventListener('click', () => {
         dot.classList.toggle('checked');
         dot.style.background = dot.classList.contains('checked') ? 'var(--accent2)' : 'var(--accent)';
         dot.style.transform = dot.classList.contains('checked') ? 'scale(1.5)' : '';
       });
     });
   })();
   
   /* ============================================================
      17. HERO ANIMATIONS — Triggered after loader
      ============================================================ */
   function triggerHeroAnimations() {
     const heroEls = document.querySelectorAll('.hero-text > *, .hero-visual');
     heroEls.forEach((el, i) => {
       el.style.opacity = '0';
       el.style.transform = 'translateY(30px)';
       el.style.transition = `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`;
       setTimeout(() => {
         el.style.opacity = '1';
         el.style.transform = 'translateY(0)';
       }, 100);
     });
   }
   
   /* ============================================================
      18. EASTER EGG — Konami Code
      ============================================================ */
   (function initEasterEgg() {
     const konamiCode = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
     let idx = 0;
   
     document.addEventListener('keydown', e => {
       if (e.key === konamiCode[idx]) {
         idx++;
         if (idx === konamiCode.length) {
           idx = 0;
           triggerEasterEgg();
         }
       } else {
         idx = 0;
       }
     });
   
     function triggerEasterEgg() {
       const msg = document.createElement('div');
       msg.style.cssText = `
         position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
         background:var(--accent);color:var(--bg);
         padding:2rem 3rem;z-index:9999;
         font-family:'Playfair Display',serif;font-size:1.5rem;
         text-align:center;border:3px solid var(--bg);
         animation:fadeUp 0.4s ease both;
       `;
       msg.innerHTML = '✦ You found the easter egg! ✦<br><small style="font-size:0.7rem;font-family:monospace;opacity:0.8">Grace appreciates curiosity 🎉</small>';
       document.body.appendChild(msg);
       setTimeout(() => {
         msg.style.transition = 'all 0.5s';
         msg.style.opacity = '0';
         msg.style.transform = 'translate(-50%,-50%) scale(0.8)';
         setTimeout(() => msg.remove(), 500);
       }, 3000);
     }
   })();
   
   /* ============================================================
      19. MOBILE MENU — Hamburger toggle for small screens
      ============================================================ */
   (function initMobileNav() {
     const nav = document.querySelector('header nav');
     if (!nav) return;
   
     // Only inject if on small screen
     const hamburger = document.createElement('button');
     hamburger.innerHTML = '☰';
     hamburger.id = 'hamburger';
     hamburger.style.cssText = `
       display:none;background:none;border:1px solid var(--border);
       color:var(--accent);padding:0.4rem 0.7rem;
       font-size:1rem;cursor:pointer;
     `;
   
     const header = document.getElementById('navbar');
     if (header) header.insertBefore(hamburger, nav);
   
     const style = document.createElement('style');
     style.textContent = `
       @media (max-width:700px) {
         #hamburger { display:block !important; }
         header nav {
           display:none;position:fixed;top:0;left:0;right:0;
           background:var(--bg);padding:5rem 2rem 2rem;
           flex-direction:column;gap:2rem;z-index:450;
           border-bottom:1px solid var(--border);
         }
         header nav.nav-open { display:flex !important; }
         header nav a { font-size:1rem; }
       }
     `;
     document.head.appendChild(style);
   
     hamburger.addEventListener('click', () => {
       nav.classList.toggle('nav-open');
       hamburger.innerHTML = nav.classList.contains('nav-open') ? '✕' : '☰';
     });
   
     // Close on link click
     nav.querySelectorAll('a').forEach(a => {
       a.addEventListener('click', () => {
         nav.classList.remove('nav-open');
         hamburger.innerHTML = '☰';
       });
     });
   })();
   
   /* ============================================================
      20. TILT EFFECT ON CARDS — 3D perspective hover
      ============================================================ */
   (function initTilt() {
     document.querySelectorAll('.bento-card, .stat-card, .service-card').forEach(card => {
       card.addEventListener('mousemove', e => {
         const rect = card.getBoundingClientRect();
         const x = e.clientX - rect.left;
         const y = e.clientY - rect.top;
         const cx = rect.width / 2;
         const cy = rect.height / 2;
         const rotX = ((y - cy) / cy) * -6;
         const rotY = ((x - cx) / cx) * 6;
   
         card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
       });
   
       card.addEventListener('mouseleave', () => {
         card.style.transform = '';
         card.style.transition = 'transform 0.5s ease';
       });
   
       card.addEventListener('mouseenter', () => {
         card.style.transition = 'transform 0.1s ease';
       });
     });
   })();
   
   console.log('%c✦ Grace Portfolio Loaded ✦', 'color:#e8c547;font-size:1.2rem;font-family:serif;background:#0a0a0f;padding:8px 16px;');
   console.log('%cKonami Code unlocks an easter egg 🎮', 'color:#888;font-size:0.8rem;');