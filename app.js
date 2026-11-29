(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;

  const progressBar = document.getElementById('progressBar');
  const currentNum = document.getElementById('currentNum');
  const totalNum = document.getElementById('totalNum');
  const indicatorTitle = document.getElementById('indicatorTitle');

  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnNotes = document.getElementById('btnNotes');
  const btnCloseNotes = document.getElementById('btnCloseNotes');
  const btnOverview = document.getElementById('btnOverview');
  const btnCloseOverview = document.getElementById('btnCloseOverview');
  const btnShare = document.getElementById('btnShare');
  const btnFullscreen = document.getElementById('btnFullscreen');

  const notesDrawer = document.getElementById('notesDrawer');
  const notesSpeaker = document.getElementById('notesSpeaker');
  const notesTime = document.getElementById('notesTime');
  const notesSlideRef = document.getElementById('notesSlideRef');
  const notesBody = document.getElementById('notesBody');

  const overviewModal = document.getElementById('overviewModal');
  const overviewGrid = document.getElementById('overviewGrid');
  const toast = document.getElementById('toast');

  // Roteiro de fala alinhado a cada slide (Bloco 1, 2 e 3)
  const speakerNotes = [
    {
      block: 'Bloco 1 · Abertura',
      time: '~45 seg',
      paragraphs: [
        'Boa noite, professoras e colegas. Nosso grupo — Danielle, Michael e Willian — escolheu analisar o filme “Na Natureza Selvagem” (Into the Wild, 2007), dirigido por Sean Penn e baseado no livro de Jon Krakauer, sob a lente fenomenológico-existencial.',
        'Vamos conduzir a apresentação por esta página interativa, acompanhando a jornada de Christopher McCandless e também o olhar de seus pais, Walt e Billie.'
      ]
    },
    {
      block: 'Bloco 1 · Postura Clínica',
      time: '~1 min',
      paragraphs: [
        'Antes de entrar na narrativa, deixamos explícita nossa postura clínica: aplicamos a epoché — a redução fenomenológica — suspendendo julgamentos morais e diagnósticos prontos.',
        'Não queremos definir se Christopher foi um herói ou um irresponsável, nem transformar seus pais em vilões. Nosso foco é compreender como cada um dos três personagens vivencia e significa a própria realidade.'
      ]
    },
    {
      block: 'Bloco 1 · Partida',
      time: '~1 min',
      paragraphs: [
        'Christopher é um jovem universitário, inteligente e com condições materiais favoráveis. Mesmo assim, após se formar, doa suas economias, queima parte do dinheiro, abandona documentos e adota o nome Alexander Supertramp.',
        'Sob a lente existencial, essa partida deixa de ser uma simples viagem ou rebeldia: ela se torna um projeto de existência para romper com um roteiro pronto que ele percebe como inautêntico.'
      ]
    },
    {
      block: 'Bloco 1 · Fenomenologia',
      time: '~1 min 15 seg',
      paragraphs: [
        'Na Fenomenologia, o conceito de mundo vivido mostra que o valor da realidade não depende apenas das condições objetivas.',
        'Apesar dos privilégios materiais, os conflitos familiares e segredos descobertos sobre os pais abalam a confiança de Christopher. Dinheiro, diploma e carreira passam a simbolizar hipocrisia, enquanto a estrada e a natureza do Alasca ganham significado de descoberta e autenticidade.'
      ]
    },
    {
      block: 'Bloco 2 · Jean-Paul Sartre',
      time: '~1 min 15 seg',
      paragraphs: [
        'Com Jean-Paul Sartre, entendemos o ser humano como um ser livre que se constrói pelas próprias escolhas — e até não escolher já é escolher.',
        'Ao romper com as expectativas familiares, Christopher assume a responsabilidade pelo próprio caminho e enfrenta a angústia de decidir sem garantias. Mas Sartre lembra: nossa liberdade é sempre situada — ser livre não significa estar livre das consequências nem dos limites concretos do mundo.'
      ]
    },
    {
      block: 'Bloco 2 · Autenticidade e Devir',
      time: '~1 min 15 seg',
      paragraphs: [
        'A crítica de Christopher ao consumismo revela busca por autenticidade, mas há uma contradição: ele corre o risco de transformar o isolamento em uma regra rígida. Sem afirmar categoricamente má-fé, vemos a tensão entre desejar liberdade pura e negar sua condição relacional.',
        'Ao mesmo tempo, o filme mostra o devir: novos nomes, lugares e principalmente os encontros na estrada transformam sua compreensão de si mesmo.'
      ]
    },
    {
      block: 'Bloco 2 · Viktor Frankl',
      time: '~1 min 15 seg',
      paragraphs: [
        'Viktor Frankl amplia esse olhar com a Logoterapia. A busca de sentido não depende de riqueza ou status, mas pode surgir nas experiências, nas atividades significativas e nos vínculos humanos — pela autotranscendência.',
        'A virada simbólica aparece no final, quando Christopher escreve no ônibus: “A felicidade só é real quando compartilhada.” A pergunta muda de “o que quero abandonar?” para “a serviço de que sentido quero viver?”.'
      ]
    },
    {
      block: 'Bloco 3 · Walt McCandless',
      time: '~1 min 15 seg',
      paragraphs: [
        'Para cumprir a leitura fenomenológica de múltiplos sujeitos, analisamos também os pais. No mundo vivido de Walt, estabilidade, carreira e provisão material são expressões de cuidado e responsabilidade.',
        'Porém, contradições familiares comprometem a confiança do filho — e a experiência do outro não se reduz à intenção de quem age. A partida de Christopher coloca Walt diante da angústia frente à liberdade do outro e da exigência da alteridade.'
      ]
    },
    {
      block: 'Bloco 3 · Billie McCandless',
      time: '~1 min 15 seg',
      paragraphs: [
        'Billie vive o afastamento de forma singular, distinta da de Walt. A ausência modifica sua rotina, seu tempo vivido e a possibilidade de imaginar o futuro.',
        'Sua experiência mostra que a liberdade individual atravessa quem permanece (ser-com). E, com Frankl, lembramos que buscar sentido na dor é uma possibilidade humana, sem romantizar ou justificar o sofrimento.'
      ]
    },
    {
      block: 'Bloco 3 · Limite e Finitude',
      time: '~1 min',
      paragraphs: [
        'No desfecho no Alasca, quando o degelo do rio impede o retorno, o isolamento confronta Christopher com a finitude e a vulnerabilidade humana.',
        'A natureza revela que autonomia e dependência coexistem. O filme não reduz a história a heroísmo nem a fracasso simples: convida a pensar as contradições da existência.'
      ]
    },
    {
      block: 'Bloco 3 · Conclusão e Debate',
      time: '~1 min 30 seg',
      paragraphs: [
        'Concluindo: buscar autenticidade também é aprender a pertencer. Liberdade exige responsabilidade, reconhecimento dos limites concretos e abertura aos vínculos sem anular a singularidade.',
        'Seguindo a postura fenomenológica de encerrar com uma pergunta e não com um diagnóstico, abrimos o debate para a turma: é possível viver de modo autêntico e livre sem cair no isolamento? Como conciliar fidelidade aos próprios valores e responsabilidade pelos vínculos?'
      ]
    },
    {
      block: 'Encerramento · Referências',
      time: '~30 seg',
      paragraphs: [
        'Aqui estão nossas referências bibliográficas alinhadas à ementa da disciplina, a síntese do nosso Diário de Bordo sobre a experiência do grupo e a declaração obrigatória de uso de Inteligência Artificial.',
        'Muito obrigado! Ficamos à disposição para o debate e para as perguntas das professoras.'
      ]
    }
  ];

  let currentIndex = 0;
  let toastTimer = null;
  let captionTimer = null;

  const pad = (n) => String(n).padStart(2, '0');

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  // Monta o trecho do filme (sem som, em loop) apenas no slide ativo
  function buildYouTubeUrl(id, start, end) {
    const params = new URLSearchParams({
      autoplay: '1',
      mute: '1',
      controls: '0',
      rel: '0',
      modestbranding: '1',
      playsinline: '1',
      loop: '1',
      playlist: id,
      start: String(start || 0),
      iv_load_policy: '3',
      disablekb: '1',
      fs: '0',
      cc_load_policy: '0'
    });
    if (end) {
      params.set('end', String(end));
    }
    return `https://www.youtube.com/embed/${id}?${params.toString()}`;
  }

  function syncMovieClips(activeIndex) {
    slides.forEach((slide, idx) => {
      const holders = slide.querySelectorAll('[data-yt-id]');
      holders.forEach((holder) => {
        if (idx === activeIndex) {
          if (!holder.querySelector('iframe')) {
            const id = holder.dataset.ytId;
            const start = holder.dataset.start;
            const end = holder.dataset.end;
            const label = holder.dataset.label || 'Trecho do filme Na Natureza Selvagem sem som';

            const iframe = document.createElement('iframe');
            iframe.src = buildYouTubeUrl(id, start, end);
            iframe.title = label;
            iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
            iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
            iframe.setAttribute('tabindex', '-1');
            iframe.addEventListener('load', () => {
              iframe.classList.add('is-loaded');
            });
            holder.appendChild(iframe);
          }
        } else {
          // Desmonta iframes de slides inativos para economizar banda e reiniciar no tempo certo
          if (holder.firstChild) {
            holder.innerHTML = '';
          }
        }
      });
    });
  }

  // Sincroniza legendas em português em ciclo suave no slide ativo
  function syncCaptions(activeIndex) {
    clearInterval(captionTimer);
    const activeSlide = slides[activeIndex];
    const captionBox = activeSlide.querySelector('[data-captions]');
    if (!captionBox) return;

    const lines = captionBox.dataset.captions.split('|').map((s) => s.trim()).filter(Boolean);
    const textEl = captionBox.querySelector('.caption-text');
    if (!textEl || lines.length === 0) return;

    let lineIdx = 0;
    textEl.classList.remove('is-fading');
    textEl.textContent = lines[0];

    const advanceCaption = () => {
      lineIdx = (lineIdx + 1) % lines.length;
      textEl.classList.add('is-fading');
      setTimeout(() => {
        textEl.textContent = lines[lineIdx];
        textEl.classList.remove('is-fading');
      }, 240);
    };

    captionBox.onclick = advanceCaption;

    if (lines.length > 1) {
      captionTimer = setInterval(advanceCaption, 6500);
    }
  }

  function updateNotes(index) {
    const data = speakerNotes[index];
    if (!data) return;
    notesSpeaker.textContent = data.block;
    notesTime.textContent = data.time;
    notesSlideRef.textContent = `Slide ${pad(index + 1)} / ${pad(total)}`;
    notesBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join('');
  }

  function renderOverview() {
    overviewGrid.innerHTML = slides
      .map((slide, idx) => {
        const title = slide.dataset.title || `Slide ${idx + 1}`;
        const activeClass = idx === currentIndex ? ' is-current' : '';
        return `
          <button class="overview-item${activeClass}" type="button" data-goto="${idx}">
            <span class="overview-num">Slide ${pad(idx + 1)}</span>
            <span class="overview-title">${title}</span>
          </button>
        `;
      })
      .join('');
  }

  function goToSlide(index, updateHash = true) {
    const clamped = Math.max(0, Math.min(total - 1, index));
    currentIndex = clamped;

    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === clamped);
      if (i === clamped) {
        slide.scrollTop = 0;
      }
    });

    const pct = ((clamped + 1) / total) * 100;
    progressBar.style.width = `${pct}%`;

    currentNum.textContent = pad(clamped + 1);
    totalNum.textContent = pad(total);
    indicatorTitle.textContent = slides[clamped].dataset.title || '';

    btnPrev.disabled = clamped === 0;
    btnNext.disabled = clamped === total - 1;

    updateNotes(clamped);
    renderOverview();
    syncMovieClips(clamped);
    syncCaptions(clamped);

    if (updateHash) {
      const targetHash = `#slide-${clamped + 1}`;
      if (window.location.hash !== targetHash) {
        try {
          history.replaceState(null, '', targetHash);
        } catch {
          window.location.hash = targetHash;
        }
      }
    }
  }

  function toggleNotes(force) {
    const open = typeof force === 'boolean' ? force : !notesDrawer.classList.contains('is-open');
    notesDrawer.classList.toggle('is-open', open);
    notesDrawer.setAttribute('aria-hidden', String(!open));
    btnNotes.setAttribute('aria-pressed', String(open));
  }

  function toggleOverview(force) {
    const open = typeof force === 'boolean' ? force : !overviewModal.classList.contains('is-open');
    overviewModal.classList.toggle('is-open', open);
    overviewModal.setAttribute('aria-hidden', String(!open));
  }

  function toggleFullscreen() {
    const fsElement = document.fullscreenElement || document.webkitFullscreenElement;
    if (!fsElement) {
      const root = document.documentElement;
      const req = root.requestFullscreen || root.webkitRequestFullscreen;
      if (req) {
        try {
          const res = req.call(root);
          if (res && typeof res.catch === 'function') res.catch(() => {});
        } catch {}
      }
    } else {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) {
        try {
          const res = exit.call(document);
          if (res && typeof res.catch === 'function') res.catch(() => {});
        } catch {}
      }
    }
  }

  // Botões principais
  btnPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
  btnNext.addEventListener('click', () => goToSlide(currentIndex + 1));

  document.querySelectorAll('[data-action="next"]').forEach((el) => {
    el.addEventListener('click', () => goToSlide(currentIndex + 1));
  });

  btnNotes.addEventListener('click', () => toggleNotes());
  btnCloseNotes.addEventListener('click', () => toggleNotes(false));

  btnOverview.addEventListener('click', () => toggleOverview());
  btnCloseOverview.addEventListener('click', () => toggleOverview(false));

  overviewModal.addEventListener('click', (e) => {
    if (e.target === overviewModal) toggleOverview(false);
    const btn = e.target.closest('[data-goto]');
    if (btn) {
      goToSlide(Number(btn.dataset.goto));
      toggleOverview(false);
    }
  });

  btnFullscreen.addEventListener('click', toggleFullscreen);

  btnShare.addEventListener('click', async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        showToast('Link copiado! Agora é só enviar para a turma.');
        return;
      }
    } catch {}

    // Fallback compatível com Safari em HTTP
    try {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      showToast('Link copiado! Agora é só enviar para a turma.');
    } catch {
      showToast('Copie o endereço na barra do navegador.');
    }
  });

  // Interatividade do Slide 04 (Mundo Vivido)
  const orbitNodes = Array.from(document.querySelectorAll('.orbit-node'));
  orbitNodes.forEach((node) => {
    node.addEventListener('click', () => {
      orbitNodes.forEach((n) => n.classList.remove('is-selected'));
      node.classList.add('is-selected');
    });
  });

  // Navegação por teclado
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'Escape') {
      toggleOverview(false);
      toggleNotes(false);
      return;
    }

    if (overviewModal.classList.contains('is-open')) return;

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        e.preventDefault();
        goToSlide(currentIndex + 1);
        break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault();
        goToSlide(currentIndex - 1);
        break;
      case 'Home':
        e.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        e.preventDefault();
        goToSlide(total - 1);
        break;
      case 'n':
      case 'N':
        e.preventDefault();
        toggleNotes();
        break;
      case 'g':
      case 'G':
        e.preventDefault();
        toggleOverview();
        break;
      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;
    }
  });

  // Gestos de toque (swipe) no celular/tablet
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (overviewModal.classList.contains('is-open') || notesDrawer.classList.contains('is-open')) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goToSlide(currentIndex + 1);
      else goToSlide(currentIndex - 1);
    }
  }, { passive: true });

  // Sincronização inicial pela hash da URL (#slide-4)
  function readHash() {
    const match = window.location.hash.match(/^#slide-(\d+)$/);
    if (match) {
      return Number(match[1]) - 1;
    }
    return 0;
  }

  window.addEventListener('hashchange', () => {
    goToSlide(readHash(), false);
  });

  goToSlide(readHash(), false);
})();
