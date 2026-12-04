(() => {
  if (!('IntersectionObserver' in window)) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) return;
  const sections = document.querySelectorAll('main section');
  const prepareTitles=section=>{
    section.querySelectorAll('h1,h2').forEach(title => {
      if(title.querySelector('.motion-char')) return;
      title.setAttribute('aria-label', title.innerText.trim().replace(/\s+/g, ' '));
      const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      let index = 0;
      nodes.forEach(node => {
        const fragment = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(word => {
          if (!word) return;
          if (/^\s+$/.test(word)) { fragment.appendChild(document.createTextNode(word)); return; }
          const wrapper = document.createElement('span');
          wrapper.className = /\p{Script=Han}/u.test(word) ? 'motion-phrase' : 'motion-word';
          wrapper.setAttribute('aria-hidden', 'true');
          const characters = typeof Intl.Segmenter === 'function'
            ? Array.from(new Intl.Segmenter(undefined, {granularity:'grapheme'}).segment(word), part => part.segment)
            : Array.from(word);
          characters.forEach(character => {
            const span = document.createElement('span');
            span.className = 'motion-char';
            span.style.setProperty('--char-index', index++);
            span.textContent = character;
            wrapper.appendChild(span);
          });
          fragment.appendChild(wrapper);
        });
        node.replaceWith(fragment);
      });
      title.style.setProperty('--char-step', Math.min(24, 600 / Math.max(index, 1)) + 'ms');
    });
  };
  sections.forEach(section => {
    prepareTitles(section);
    section.querySelectorAll('h3,h4,p,blockquote,.eyebrow,.founder-copy .sub').forEach((element,index) => {
      element.classList.add('motion-rise');
      element.style.setProperty('--text-delay', Math.min(index * 65, 320) + 'ms');
    });
    section.classList.add('section-motion');
  });
  // Introduce all text when its SECTION enters the visible part of the screen.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, {threshold:0, rootMargin:'0px 0px -10% 0px'});
  sections.forEach(section => observer.observe(section));
  document.addEventListener('moksha:languagechange',()=>sections.forEach(prepareTitles));
})();
