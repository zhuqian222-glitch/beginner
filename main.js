/* ==========================================================
   DIALOGUE DATA — extracted from all 8 Figma frames
   ========================================================== */
const dialogues = [
  {
    speaker:'left', name:'奥利奥策划',
    segments:[{text:'这儿给我干到哪里来了？ 我的身体...我的身体怎么变成毛茸茸的？',color:'white'}],
    emotion:'surprise', typingSpeed:55, layout:'tall',
    bg:'assets/CodeBuddyAssets/782_569/2.png',
    charLeftImg:'assets/CodeBuddyAssets/782_569/3.png', charRightImg:null,
    charLeftEnlarged:false, arrowSvg:'assets/CodeBuddyAssets/782_569/1.svg',
    emoSymbol:'❗', emoPos:'left'
  },
  {
    speaker:'right', name:'神秘企鹅',
    segments:[
      {text:'人类你现在操控的是我的身体！\n你被信号塔强大的能量召唤到',color:'white'},
      {text:'奥星',color:'highlight'},
      {text:'，但似乎中间出了什么岔子...\n位置发生了偏移',color:'white'}
    ],
    emotion:'nod', typingSpeed:50, layout:'normal',
    bg:'assets/CodeBuddyAssets/782_570/8.png',
    charLeftImg:'assets/CodeBuddyAssets/782_570/9.png',
    charRightImg:'assets/CodeBuddyAssets/782_570/28.png',
    charLeftEnlarged:false, arrowSvg:'assets/CodeBuddyAssets/782_570/7.svg',
    emoSymbol:'💫', emoPos:'right'
  },
  {
    speaker:'left', name:'奥利奥策划',
    segments:[{text:'为什么我在你的身体里？这里是哪里？',color:'white'}],
    emotion:'worry', typingSpeed:55, layout:'tall',
    bg:'assets/CodeBuddyAssets/782_571/2.png',
    charLeftImg:'assets/CodeBuddyAssets/782_571/3.png',
    charRightImg:'assets/CodeBuddyAssets/782_571/4.png',
    charLeftEnlarged:true, arrowSvg:'assets/CodeBuddyAssets/782_571/1.svg',
    emoSymbol:'❓', emoPos:'left'
  },
  {
    speaker:'right', name:'神秘企鹅',
    segments:[
      {text:'我是负责接引你的',color:'white'},
      {text:'光仔',color:'highlight'},
      {text:'，有梗的人类在奥星是可以与光仔进行融合的，目前我们处于融合状态。',color:'white'}
    ],
    emotion:'nod', typingSpeed:50, layout:'normal',
    bg:'assets/CodeBuddyAssets/782_572/2.png',
    charLeftImg:'assets/CodeBuddyAssets/782_572/3.png',
    charRightImg:'assets/CodeBuddyAssets/782_572/4.png',
    charLeftEnlarged:false, arrowSvg:'assets/CodeBuddyAssets/782_572/1.svg',
    emoSymbol:'✨', emoPos:'right'
  },
  {
    speaker:'right', name:'神秘企鹅',
    segments:[
      {text:'看来是长老们召唤出错了，把你召唤到了一艘奥星的飞船上，而这艘飞船通向奥星危机的源头！——',color:'white'},
      {text:'奥星电子城',color:'highlight'}
    ],
    emotion:'shake', typingSpeed:48, layout:'normal',
    bg:'assets/CodeBuddyAssets/782_573/2.png',
    charLeftImg:'assets/CodeBuddyAssets/782_573/3.png',
    charRightImg:'assets/CodeBuddyAssets/782_573/4.png',
    charLeftEnlarged:false, arrowSvg:'assets/CodeBuddyAssets/782_573/1.svg',
    emoSymbol:'⚠️', emoPos:'right'
  },
  {
    speaker:'left', name:'奥利奥策划',
    segments:[{text:'危机',color:'highlight'},{text:'！这里很危险吗？',color:'white'}],
    emotion:'surprise', typingSpeed:55, layout:'tall',
    bg:'assets/CodeBuddyAssets/782_574/2.png',
    charLeftImg:'assets/CodeBuddyAssets/782_574/3.png',
    charRightImg:'assets/CodeBuddyAssets/782_574/4.png',
    charLeftEnlarged:true, arrowSvg:'assets/CodeBuddyAssets/782_574/1.svg',
    emoSymbol:'😰', emoPos:'left'
  },
  {
    speaker:'right', name:'神秘企鹅',
    segments:[
      {text:'不用担心，我会帮助你，危机的同时伴随着机遇，\n奥星电子城中有大量的',color:'white'},
      {text:'梗物资',color:'highlight'},
      {text:'，这些梗物资可以释放出大量的',color:'white'},
      {text:'梗能量',color:'highlight'},
      {text:'。',color:'white'}
    ],
    emotion:'nod', typingSpeed:48, layout:'normal',
    bg:'assets/CodeBuddyAssets/782_575/2.png',
    charLeftImg:'assets/CodeBuddyAssets/782_575/3.png',
    charRightImg:'assets/CodeBuddyAssets/782_575/4.png',
    charLeftEnlarged:false, arrowSvg:'assets/CodeBuddyAssets/782_575/1.svg',
    emoSymbol:'💪', emoPos:'right'
  },
  {
    speaker:'right', name:'神秘企鹅',
    segments:[{text:'看到前面那个奇怪装置了没，从那里前往，\n你前去探查一番，顺便熟悉熟悉这具身体',color:'white'}],
    emotion:'nod', typingSpeed:50, layout:'normal',
    bg:'assets/CodeBuddyAssets/782_576/2.png',
    charLeftImg:'assets/CodeBuddyAssets/782_576/3.png',
    charRightImg:'assets/CodeBuddyAssets/782_576/4.png',
    charLeftEnlarged:false, arrowSvg:'assets/CodeBuddyAssets/782_576/1.svg',
    emoSymbol:'👉', emoPos:'right'
  }
];

/* ==========================================================
   DOM References
   ========================================================== */
const scene      = document.getElementById('scene');
const bgImg      = document.getElementById('bgImg');
const charLeft   = document.getElementById('charLeft');
const charRight  = document.getElementById('charRight');
const nameWrapper= document.getElementById('nameWrapper');
const charName   = document.getElementById('charName');
const dialogueArea       = document.getElementById('dialogueArea');
const dialogueTextWrapper= document.getElementById('dialogueTextWrapper');
const dialogueText       = document.getElementById('dialogueText');
const typingCursor       = document.getElementById('typingCursor');
const arrow      = document.getElementById('arrow');
const clickHint  = document.getElementById('clickHint');
const emoDeco    = document.getElementById('emoDeco');

const guideScene     = document.getElementById('guideScene');
const guideDecoUpper = document.querySelector('.guide-deco-upper');
const guideDecoLower = document.querySelector('.guide-deco-lower');
let   guideTextSpan  = document.querySelector('.guide-text');

/* Frame 24 DOM */
const frame24Scene     = document.getElementById('frame24Scene');
const frame24Bg        = document.getElementById('frame24Bg');
const frame24Prompt    = document.getElementById('frame24Prompt');
const frame24Arrow     = document.getElementById('frame24Arrow');
const frame24BigArrow  = document.getElementById('frame24BigArrow');
const frame24YellowZone= document.getElementById('frame24YellowZone');
const frame24ActionWrap= document.getElementById('frame24ActionWrap');
const frame24ActionImg = document.getElementById('frame24ActionImg');
const frame24EnterBtn  = document.getElementById('frame24EnterBtn');
const frame24Avatar    = document.getElementById('frame24Avatar');
const frame24Teleport  = document.getElementById('frame24Teleport');

/* ==========================================================
   State
   ========================================================== */
let currentIndex = -1, isTyping = false, typingTimer = null, started = false;
let flatChars = [], charPos = 0;
let guideActive = false, guideCompleting = false, guideStep = 0;
let prevSpeaker = null;
let frame24Active = false, frame24Step = 0, frame24Transitioning = false;
let frame24CountdownLocked = false;  // 倒计时锁定状态
let frame24CountdownTimer = null;    // 倒计时定时器
let finished = false;

/* ==========================================================
   Click / Tap handler
   ========================================================== */
document.addEventListener('click', handleClick);
document.addEventListener('touchend', e => { e.preventDefault(); handleClick(e); });

function handleClick(e) {
  if (finished) return;
  /* Frame 24 active — delegate to frame24 handler */
  if (frame24Active) {
    handleFrame24Click(e);
    return;
  }
  if (guideActive && !guideCompleting) {
    guideCompleting = true;
    if (guideStep === 0) completeGuideStep_toCheckmark(() => transitionToFrame13());
    else if (guideStep === 1) completeGuideStep_toCheckmark(() => transitionToFrame15());
    else if (guideStep === 2) completeGuideStep_toCheckmark(() => transitionToFrame17());
    return;
  }
  if (guideCompleting) return;
  if (!started) {
    started = true;
    clickHint.classList.add('hidden');
    setTimeout(() => charLeft.classList.add('enter'), 100);
    setTimeout(() => advanceDialogue(), 600);
    return;
  }
  if (isTyping) { clearTimeout(typingTimer); renderFullText(); finishTyping(); return; }
  advanceDialogue();
}

/* ==========================================================
   Advance to next dialogue line
   ========================================================== */
function advanceDialogue() {
  currentIndex++;
  if (currentIndex >= dialogues.length) { transitionToGuide(); return; }
  const d = dialogues[currentIndex];

  // Hide arrow & show cursor
  arrow.classList.remove('visible');
  typingCursor.classList.remove('hidden');

  // Update background
  bgImg.src = d.bg;
  arrow.src = d.arrowSvg;

  // Layout
  if (d.layout === 'tall') {
    dialogueArea.classList.add('tall');
    nameWrapper.className = 'char-name-wrapper pos-tall';
    dialogueTextWrapper.className = 'dialogue-text-wrapper pos-tall';
  } else {
    dialogueArea.classList.remove('tall');
    nameWrapper.className = 'char-name-wrapper pos-normal';
    dialogueTextWrapper.className = 'dialogue-text-wrapper pos-normal';
  }

  // Speaker name with fade-in
  charName.textContent = d.name;
  setTimeout(() => nameWrapper.classList.add('visible'), 50);

  // Update left character
  if (d.charLeftImg) {
    charLeft.src = d.charLeftImg;
    charLeft.classList.remove('char-hidden');
    charLeft.classList.add('enter');
    d.charLeftEnlarged ? charLeft.classList.add('enlarged') : charLeft.classList.remove('enlarged');
  } else { charLeft.classList.add('char-hidden'); }

  // Update right character
  if (d.charRightImg) {
    charRight.src = d.charRightImg;
    charRight.classList.remove('char-hidden');
    charRight.classList.add('enter');
    d.layout === 'tall' ? charRight.classList.add('shrunk') : charRight.classList.remove('shrunk');
  } else { charRight.classList.add('char-hidden'); }

  // Active/inactive speaker with visual state switch
  setActiveSpeaker(d.speaker);

  // Emotion animation
  triggerEmotion(d.speaker, d.emotion);

  // Emotion decorator symbol
  showEmotionDecorator(d);

  prevSpeaker = d.speaker;

  // Build flat chars
  flatChars = [];
  d.segments.forEach(seg => { for (const ch of seg.text) flatChars.push({char:ch, color:seg.color}); });
  startTyping(d.typingSpeed || 55);
}

/* ==========================================================
   Active-speaker highlight with visual state switch
   ========================================================== */
function setActiveSpeaker(side) {
  const allEmotions = ['emotion-surprise','emotion-shake','emotion-nod','emotion-jump','emotion-worry'];
  if (side === 'left') {
    charLeft.classList.remove('inactive'); charLeft.classList.add('speaking');
    charRight.classList.add('inactive'); charRight.classList.remove('speaking');
    // Visual state switch flash on speaker change
    if (prevSpeaker && prevSpeaker !== 'left') flashSpeakerSwitch(charLeft);
  } else {
    charRight.classList.remove('inactive'); charRight.classList.add('speaking');
    charLeft.classList.add('inactive'); charLeft.classList.remove('speaking');
    if (prevSpeaker && prevSpeaker !== 'right') flashSpeakerSwitch(charRight);
  }
}

function flashSpeakerSwitch(el) {
  el.style.transition = 'filter .15s ease';
  el.style.filter = 'brightness(1.6) saturate(1.2)';
  setTimeout(() => {
    el.style.filter = '';
    el.style.transition = 'filter .5s ease, transform .5s ease, opacity .5s ease, width .5s ease';
  }, 200);
}

/* ==========================================================
   Emotion Decorator - shows matching mood symbol
   ========================================================== */
function showEmotionDecorator(d) {
  if (!d.emoSymbol) return;
  emoDeco.classList.remove('show','hide');
  void emoDeco.offsetWidth;
  emoDeco.textContent = d.emoSymbol;

  const charEl = d.emoPos === 'left' ? charLeft : charRight;
  const rect = charEl.getBoundingClientRect();
  if (d.emoPos === 'left') {
    emoDeco.style.left = (rect.left + rect.width * 0.3) + 'px';
    emoDeco.style.right = '';
  } else {
    emoDeco.style.left = '';
    emoDeco.style.right = (window.innerWidth - rect.right + rect.width * 0.3) + 'px';
  }
  emoDeco.style.top = (rect.top - 15) + 'px';

  requestAnimationFrame(() => emoDeco.classList.add('show'));
}

function hideEmotionDecorator() {
  emoDeco.classList.remove('show');
  emoDeco.classList.add('hide');
}

/* ==========================================================
   Emotion burst
   ========================================================== */
function triggerEmotion(side, emotion) {
  if (!emotion) return;
  const el = side === 'left' ? charLeft : charRight;
  const cls = `emotion-${emotion}`;
  el.classList.remove('speaking','emotion-surprise','emotion-shake','emotion-nod','emotion-jump','emotion-worry');
  void el.offsetWidth;
  el.classList.add(cls);
  el.addEventListener('animationend', function handler() {
    el.removeEventListener('animationend', handler);
    el.classList.remove(cls);
    el.classList.add('speaking');
  });
}

/* ==========================================================
   Typewriter Effect
   ========================================================== */
function startTyping(speed) {
  charPos = 0; isTyping = true; dialogueText.innerHTML = '';
  function typeNext() {
    if (charPos >= flatChars.length) { finishTyping(); return; }
    const fc = flatChars[charPos];
    if (fc.char === '\n') { dialogueText.innerHTML += '<br>'; }
    else {
      const cssClass = fc.color === 'highlight' ? 'text-highlight' : 'text-white';
      const lastChild = dialogueText.lastElementChild;
      if (lastChild && lastChild.classList.contains(cssClass)) lastChild.textContent += fc.char;
      else { const span = document.createElement('span'); span.className = cssClass; span.textContent = fc.char; dialogueText.appendChild(span); }
    }
    charPos++;
    typingTimer = setTimeout(typeNext, speed + (Math.random() * 30 - 15));
  }
  typeNext();
}

function renderFullText() {
  dialogueText.innerHTML = '';
  let currentColor = null, currentSpan = null;
  flatChars.forEach(fc => {
    if (fc.char === '\n') { dialogueText.appendChild(document.createElement('br')); currentSpan = null; currentColor = null; return; }
    if (fc.color !== currentColor) { currentColor = fc.color; currentSpan = document.createElement('span'); currentSpan.className = fc.color === 'highlight' ? 'text-highlight' : 'text-white'; dialogueText.appendChild(currentSpan); }
    currentSpan.textContent += fc.char;
  });
}

function finishTyping() {
  isTyping = false;
  typingCursor.classList.add('hidden');
  const d = dialogues[currentIndex];
  const el = d.speaker === 'left' ? charLeft : charRight;
  el.classList.remove('speaking');
  // Show floating arrow after typing ends
  setTimeout(() => arrow.classList.add('visible'), 200);
  // Hide emotion decorator
  setTimeout(() => hideEmotionDecorator(), 300);
}

/* ==========================================================
   Transition to Guide Scene
   ========================================================== */
function transitionToGuide() {
  hideEmotionDecorator();
  scene.classList.add('fade-out');
  setTimeout(() => { guideScene.classList.add('active'); guideActive = true; guideStep = 0; }, 800);
}

/* ==========================================================
   Guide: Complete step → checkmark + shine + fade
   ========================================================== */
function completeGuideStep_toCheckmark(callback) {
  const prompt = document.querySelector('.guide-prompt');

  if (guideStep === 0) {
    const gc = document.querySelector('.guide-bottom-char');
    gc.style.transition = 'opacity .5s ease-out'; gc.style.opacity = '0';
  }
  if (guideStep === 1) {
    const rc = document.querySelector('.guide-right-char');
    rc.classList.remove('active'); rc.classList.add('fade-out');
  }
  if (guideStep === 2) {
    const sc = document.querySelector('.guide-side-char');
    sc.classList.remove('active'); sc.style.transition = 'opacity .5s ease-out'; sc.style.opacity = '0';
    const guideBg = document.querySelector('.guide-bg');
    const guideBgNext = document.querySelector('.guide-bg-next');
    guideBgNext.src = 'assets/CodeBuddyAssets/92_1840/1.png';
    const startCrossfade = () => { guideBg.classList.add('crossfade-out'); guideBgNext.classList.add('crossfade-in'); };
    guideBgNext.onload = startCrossfade;
    if (guideBgNext.complete && guideBgNext.naturalWidth > 0) startCrossfade();
  }

  guideDecoUpper.style.opacity = '0';
  guideDecoLower.style.opacity = '0';

  setTimeout(() => {
    const checkmarkSvg = guideStep === 0 ? 'assets/CodeBuddyAssets/41_1098/2.svg'
      : guideStep === 1 ? 'assets/CodeBuddyAssets/41_1104/2.svg'
      : 'assets/CodeBuddyAssets/41_1098/2.svg';
    guideDecoUpper.src = checkmarkSvg;
    guideDecoUpper.classList.add('pop-in');
    guideDecoLower.style.opacity = '0';

    // Shine burst
    const shineBurst = document.createElement('div');
    shineBurst.className = 'shine-burst'; prompt.appendChild(shineBurst);
    const sps = [{x:-15,y:-10,d:0},{x:25,y:-18,d:80},{x:35,y:12,d:50},{x:-8,y:28,d:120},{x:40,y:-5,d:160}];
    const sparkles = [];
    sps.forEach(sp => {
      const star = document.createElement('div'); star.className = 'star-sparkle';
      star.style.left = `calc(100vh * ${114+sp.x}/750)`;
      star.style.top = `calc(100vh * ${16+sp.y}/750)`;
      star.style.animationDelay = sp.d+'ms';
      prompt.appendChild(star); sparkles.push(star);
    });
    setTimeout(() => { shineBurst.remove(); sparkles.forEach(s => s.remove()); }, 800);
  }, 300);

  setTimeout(() => {
    guideDecoUpper.classList.remove('pop-in');
    void guideDecoUpper.offsetWidth;
    guideDecoUpper.classList.add('fade-away');
    guideDecoLower.style.display = 'none';
    document.querySelector('.guide-text-wrap').querySelectorAll('span').forEach(s => s.classList.add('fade-away'));
  }, 1100);

  setTimeout(() => { if (callback) callback(); }, 1600);
}

/* ==========================================================
   Frame transitions with shine effects
   ========================================================== */
function createShineSparkles(prompt, positions) {
  const shineBurst = document.createElement('div');
  shineBurst.className = 'shine-text-burst'; prompt.appendChild(shineBurst);
  const sparkles = [];
  positions.forEach(sp => {
    const star = document.createElement('div'); star.className = 'text-star-sparkle';
    star.style.left = `calc(100vh * ${123+sp.x}/750)`;
    star.style.top = `calc(100vh * ${70+sp.y}/750)`;
    star.style.animationDelay = sp.d+'ms';
    prompt.appendChild(star); sparkles.push(star);
  });
  setTimeout(() => { shineBurst.remove(); sparkles.forEach(s => s.remove()); }, 900);
}

function transitionToFrame13() {
  const prompt = document.querySelector('.guide-prompt');
  guideDecoUpper.classList.remove('fade-away','shine-entrance');
  guideDecoLower.classList.remove('fade-away','shine-entrance');
  guideDecoLower.style.display = '';
  guideTextSpan.classList.remove('fade-away','shine-text-in');
  void guideDecoUpper.offsetWidth; void guideDecoLower.offsetWidth; void guideTextSpan.offsetWidth;
  guideDecoUpper.style.opacity = '0'; guideDecoLower.style.opacity = '0'; guideTextSpan.style.opacity = '0';

  document.querySelector('.guide-bg').src = 'assets/CodeBuddyAssets/782_579/3.png';
  document.querySelector('.guide-char-avatar').src = 'assets/CodeBuddyAssets/782_579/4.png';
  document.querySelector('.guide-text-bg').src = 'assets/CodeBuddyAssets/41_1138/1.svg';
  guideDecoUpper.src = 'assets/CodeBuddyAssets/41_1138/2.svg';
  guideDecoLower.src = 'assets/CodeBuddyAssets/41_1138/3.svg';
  guideTextSpan.textContent = '滑动右屏幕旋转视角';
  prompt.style.top = 'calc(100vh * 286/750)'; prompt.style.left = 'calc(100vh * 109/750)';

  setTimeout(() => {
    guideDecoUpper.style.opacity = ''; guideDecoUpper.classList.add('shine-entrance');
    guideDecoLower.style.opacity = ''; guideDecoLower.classList.add('shine-entrance');
    guideTextSpan.style.opacity = ''; guideTextSpan.classList.add('shine-text-in');
    createShineSparkles(prompt, [{x:-10,y:-12,d:0},{x:20,y:-20,d:60},{x:60,y:-8,d:100},{x:100,y:-15,d:140},{x:140,y:5,d:80},{x:180,y:-18,d:180},{x:220,y:-5,d:120},{x:250,y:-12,d:200}]);
  }, 300);

  setTimeout(() => {
    const rc = document.querySelector('.guide-right-char');
    rc.classList.remove('fade-out'); rc.classList.add('active');
  }, 500);

  guideStep = 1; guideActive = true; guideCompleting = false;
}

function transitionToFrame15() {
  const prompt = document.querySelector('.guide-prompt');
  guideDecoUpper.classList.remove('fade-away','shine-entrance','pop-in');
  guideDecoLower.classList.remove('fade-away','shine-entrance');
  guideDecoLower.style.display = '';
  guideTextSpan.classList.remove('fade-away','shine-text-in');
  void guideDecoUpper.offsetWidth; void guideDecoLower.offsetWidth; void guideTextSpan.offsetWidth;
  guideDecoUpper.style.opacity = '0'; guideDecoLower.style.opacity = '0'; guideTextSpan.style.opacity = '0';

  const joystick = document.querySelector('.joystick-wrap');
  joystick.style.transition = 'opacity .5s ease-out'; joystick.style.opacity = '0';

  document.querySelector('.guide-bg').src = 'assets/CodeBuddyAssets/782_581/3.png';
  document.querySelector('.guide-char-avatar').src = 'assets/CodeBuddyAssets/782_581/4.png';
  document.querySelector('.guide-text-bg').src = 'assets/CodeBuddyAssets/41_1138/1.svg';
  guideDecoUpper.src = 'assets/CodeBuddyAssets/41_1138/2.svg';
  guideDecoLower.src = 'assets/CodeBuddyAssets/41_1138/3.svg';

  const textWrap = document.querySelector('.guide-text-wrap');
  textWrap.innerHTML = '';
  const s1 = document.createElement('span'); s1.className = 'guide-text'; s1.textContent = '进入光圈，读秒结束离开飞船'; s1.style.opacity = '0';
  textWrap.appendChild(s1);
  prompt.style.left = 'calc(100vh * 109/750)'; prompt.style.top = 'calc(100vh * 286/750)';

  setTimeout(() => {
    guideDecoUpper.style.opacity = ''; guideDecoUpper.classList.add('shine-entrance');
    guideDecoLower.style.opacity = ''; guideDecoLower.classList.add('shine-entrance');
    s1.style.opacity = ''; s1.classList.add('shine-text-in');
    createShineSparkles(prompt, [{x:-10,y:-12,d:0},{x:30,y:-20,d:60},{x:70,y:-8,d:100},{x:110,y:-15,d:140},{x:150,y:5,d:80},{x:190,y:-18,d:180}]);
  }, 300);

  setTimeout(() => {
    const sc = document.querySelector('.guide-side-char');
    sc.style.opacity = ''; sc.style.transition = ''; sc.classList.add('active');
  }, 500);

  guideStep = 2; guideActive = true; guideCompleting = false;
}

function transitionToFrame17() {
  const prompt = document.querySelector('.guide-prompt');
  const guideBg = document.querySelector('.guide-bg');
  const guideBgNext = document.querySelector('.guide-bg-next');

  guideBg.classList.remove('crossfade-out'); guideBg.style.transition = 'none'; guideBg.style.opacity = '1'; guideBg.style.transform = '';
  guideBgNext.classList.remove('crossfade-in'); guideBgNext.style.transition = 'none'; guideBgNext.style.opacity = '0'; guideBgNext.style.transform = '';
  requestAnimationFrame(() => { guideBg.style.transition = ''; guideBgNext.style.transition = ''; });

  guideDecoUpper.classList.remove('fade-away','shine-entrance','pop-in');
  guideDecoLower.classList.remove('fade-away','shine-entrance');
  guideDecoLower.style.display = '';
  void guideDecoUpper.offsetWidth; void guideDecoLower.offsetWidth;
  guideDecoUpper.style.opacity = '0';
  guideDecoLower.style.opacity = '0';

  const textWrap = document.querySelector('.guide-text-wrap');
  textWrap.querySelectorAll('span').forEach(s => { s.classList.remove('fade-away','shine-text-in'); s.style.opacity = '0'; s.style.animation = ''; });

  document.querySelector('.guide-bg').src = 'assets/CodeBuddyAssets/92_1840/1.png';
  document.querySelector('.guide-char-avatar').src = 'assets/CodeBuddyAssets/92_1840/3.png';
  document.querySelector('.guide-text-bg').src = 'assets/CodeBuddyAssets/92_1840/1.svg';
  guideDecoUpper.src = 'assets/CodeBuddyAssets/41_1138/2.svg';
  guideDecoLower.src = 'assets/CodeBuddyAssets/41_1138/3.svg';

  textWrap.innerHTML = '';
  const s1 = document.createElement('span'); s1.className = 'guide-text'; s1.textContent = '进入光圈，读秒结束离开飞船'; s1.style.opacity = '0';
  textWrap.appendChild(s1);
  prompt.style.left = 'calc(100vh * 26/750)'; prompt.style.top = 'calc(100vh * 286/750)';

  // Immediately hide the prompt — instant, no animation
  prompt.style.transition = 'none';
  prompt.style.opacity = '0';
  prompt.style.visibility = 'hidden';

  // Show the gold arrow after a short delay
  setTimeout(() => {
    const goldArrow = document.querySelector('.guide-gold-arrow');
    goldArrow.classList.add('active');
  }, 500);

  // Auto-transition to Frame 24 (NPC dialogue scene) after gold arrow shows
  setTimeout(() => {
    transitionToFrame24();
  }, 2000);

  guideStep = 3; guideActive = false; guideCompleting = false;
}

/* ==========================================================
   Frame 24 — NPC Encounter Scene (Frame 19-26)
   ========================================================== */
const frame24Dialogues = [
  // Frame 19 (41_2934): 奥利奥策划
  {
    speaker: '奥利奥策划',
    segments: [
      {text: '噢.....这里就是', color: 'white'},
      {text: '奥星电子城', color: 'highlight'},
      {text: '了吗？十分的复古！', color: 'white'}
    ],
    bg: 'assets/CodeBuddyAssets/41_2934/2.png',
    arrow: 'assets/CodeBuddyAssets/41_2934/1.svg',  // 向下小箭头是 1.svg
    npc: 'assets/CodeBuddyAssets/41_2934/4.png',
    npc2: null,
    type: 'dialogue'
  },
  // Frame 20 (41_2935): 神秘企鹅
  {
    speaker: '神秘企鹅',
    segments: [
      {text: '当然不是....要从', color: 'white'},
      {text: '入口', color: 'highlight'},
      {text: '进去。', color: 'white'}
    ],
    bg: 'assets/CodeBuddyAssets/41_2935/2.png',
    arrow: 'assets/CodeBuddyAssets/41_2935/1.svg',  // 向下小箭头是 1.svg
    npc: 'assets/CodeBuddyAssets/41_2935/4.png',
    npc2: 'assets/CodeBuddyAssets/41_2935/5.png',
    type: 'dialogue'
  },
  // Frame 21 (41_2936): 奥利奥策划
  {
    speaker: '奥利奥策划',
    segments: [
      {text: '路口，路口，在哪里？', color: 'white'}
    ],
    bg: 'assets/CodeBuddyAssets/41_2936/2.png',
    arrow: 'assets/CodeBuddyAssets/41_2936/1.svg',  // 向下小箭头是 1.svg
    npc: 'assets/CodeBuddyAssets/41_2936/4.png',
    npc2: 'assets/CodeBuddyAssets/41_2936/5.png',
    type: 'dialogue'
  },
  // Frame 22 (41_2937): 神秘企鹅
  {
    speaker: '神秘企鹅',
    segments: [
      {text: '前方，有个', color: 'white'},
      {text: '蒜鸟驿站', color: 'highlight'},
      {text: '的招牌，显示着', color: 'white'},
      {text: '无人', color: 'highlight'},
      {text: '前去看！', color: 'white'}
    ],
    bg: 'assets/CodeBuddyAssets/41_2937/2.png',
    arrow: 'assets/CodeBuddyAssets/41_2937/1.svg',  // 向下小箭头是 1.svg
    npc: 'assets/CodeBuddyAssets/41_2937/4.png',
    npc2: 'assets/CodeBuddyAssets/41_2937/5.png',
    type: 'dialogue'
  },
  // Frame 23 (41_2938): 提示框
  {
    bg: 'assets/CodeBuddyAssets/41_2938/4.png',
    arrow: 'assets/CodeBuddyAssets/41_2938/5.png',
    avatar: 'assets/CodeBuddyAssets/41_2938/6.png',
    promptText: '进入蒜鸟驿站内部',
    type: 'prompt',
    showYellow: false,
    showAction: false
  },
  // Frame 24 (41_2939): 进入按钮
  {
    bg: 'assets/CodeBuddyAssets/41_2939/7.png',
    avatar: 'assets/CodeBuddyAssets/41_2939/9.png',
    enter: 'assets/CodeBuddyAssets/41_2939/8.png',
    action: 'assets/CodeBuddyAssets/41_2939/10.png',
    promptText: '进入蒜鸟驿站内部',
    type: 'action',
    showYellow: true,
    showAction: true,
    showEnter: true
  },
  // Frame 25 (41_2940): 提示框 - 切换为绿色打勾后消失
  {
    bg: 'assets/CodeBuddyAssets/41_2940/3.png',
    arrow: 'assets/CodeBuddyAssets/41_2940/4.png',
    arrowPos: { left: 393, top: 178 },  // Frame 25 箭头位置与设计稿一致
    avatar: 'assets/CodeBuddyAssets/41_2940/5.png',
    promptBg: 'assets/CodeBuddyAssets/41_2940/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2940/2.svg',  // 绿色打勾
    promptPos: { left: 128, top: 279 },  // Frame 25 提示框位置
    promptDecoPos: { left: 115, top: 29 },  // 绿色打勾位置
    promptText: '进入蒜鸟驿站内部',
    type: 'prompt',
    showYellow: false,
    showAction: false,
    autoHidePrompt: true,  // 提示框打勾后消失
    greenGlow: true  // 绿色发光效果
  },
  // Frame 26 (41_2941): 对话 - 奥利奥策划 (黑暗场景)
  {
    speaker: '奥利奥策划',
    segments: [
      {text: '啊......里面一片漆黑！', color: 'white'}
    ],
    bg: 'assets/CodeBuddyAssets/41_2941/16.png',
    arrow: 'assets/CodeBuddyAssets/41_2941/15.svg',
    npc: 'assets/CodeBuddyAssets/41_2941/19.png',
    bigArrow: 'assets/CodeBuddyAssets/41_2941/18.png',
    bigArrowPos: { left: 393, top: 178 },
    type: 'dialogue',
    darkOverlay: true
  },
  // Frame 28 (41_2942): 对话 - 神秘企鹅
  {
    speaker: '神秘企鹅',
    segments: [
      {text: '看前面有个发着金光的', color: 'white'},
      {text: '手提包', color: 'highlight'},
      {text: '！里面可能有宝贝 前去打开他！', color: 'white'}
    ],
    bg: 'assets/CodeBuddyAssets/41_2942/16.png',
    arrow: 'assets/CodeBuddyAssets/41_2942/15.svg',
    npc: 'assets/CodeBuddyAssets/41_2942/19.png',
    npc2: 'assets/CodeBuddyAssets/41_2942/20.png',
    bigArrow: 'assets/CodeBuddyAssets/41_2942/18.png',
    bigArrowPos: { left: 393, top: 141 },
    type: 'dialogue',
    darkOverlay: true
  },
  // Frame 29 (41_2943): 提示框 - 打开手提袋寻找宝贝
  {
    bg: 'assets/CodeBuddyAssets/41_2943/18.png',
    arrow: 'assets/CodeBuddyAssets/41_2943/20.png',
    arrowPos: { left: 393, top: 143 },
    avatar: 'assets/CodeBuddyAssets/41_2943/21.png',
    promptPos: { left: 123, top: 279 },
    promptText: '打开手提袋寻找宝贝',
    type: 'prompt',
    showYellow: false,
    showAction: false
  },
  // Frame 30 (41_2944): Action - 提示框 + 可点击手提袋
  {
    bg: 'assets/CodeBuddyAssets/41_2944/6.png',
    avatar: 'assets/CodeBuddyAssets/41_2944/8.png',
    enter: 'assets/CodeBuddyAssets/41_2944/7.png',
    action: 'assets/CodeBuddyAssets/41_2944/9.png',
    actionPos: { left: 905, top: 342 },
    enterPos: { left: 862, top: 304 },
    promptBg: 'assets/CodeBuddyAssets/41_2944/1.svg',
    promptDeco1: 'assets/CodeBuddyAssets/41_2944/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2944/3.svg',
    promptDecoPos1: { left: 114, top: 16 },
    promptDecoPos2: { left: 124.15, top: 33.77 },
    promptPos: { left: 86, top: 268 },
    promptText: '打开手提袋寻找宝贝',
    type: 'action',
    showYellow: true,
    showAction: true,
    showEnter: true,
    redExclamation: true
  },
  // Frame 31 (41_2945): 点击后弹出物品框 - 绿色打勾
  {
    bg: 'assets/CodeBuddyAssets/41_2945/7.png',
    avatar: 'assets/CodeBuddyAssets/41_2945/10.png',
    promptBg: 'assets/CodeBuddyAssets/41_2945/5.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2945/6.svg',
    promptPos: { left: 68, top: 285 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '打开手提袋寻找宝贝',
    type: 'itemBox',
    greenGlow: true,
    autoHidePrompt: true
  },
  // Frame 32 (41_2946): 点击物品 - 黄色高亮选中
  {
    bg: 'assets/CodeBuddyAssets/41_2946/5.png',
    type: 'itemSelect',
    darkOverlay: true,
    selectedItem: 'assets/CodeBuddyAssets/41_2946/7.png',
    selectedItemPos: { left: 398, top: 406, width: 271, height: 82 },
    itemPreview: 'assets/CodeBuddyAssets/41_2946/8.png',
    itemPreviewPos: { left: 525, top: 473, width: 181, height: 154 }
  },
  // Frame 33 (41_2947): 对话 - 奥利奥策划 (法棍)
  {
    speaker: '奥利奥策划',
    segments: [
      {text: '啊！怎么掉落了一根', color: 'white'},
      {text: '法棍', color: 'highlight'},
      {text: '，我可不饿！', color: 'white'}
    ],
    bg: 'assets/CodeBuddyAssets/41_2947/2.png',
    arrow: 'assets/CodeBuddyAssets/41_2947/1.svg',
    npc: 'assets/CodeBuddyAssets/41_2947/3.png',
    type: 'dialogue',
    darkOverlay: true
  },
  // Frame 34 (41_2948): 对话 - 神秘企鹅
  {
    speaker: '神秘企鹅',
    segments: [
      {text: '这可不是吃的！是武器！法棍够硬就可以拿来锤人，快收好，可以拿来防身。', color: 'white'}
    ],
    bg: 'assets/CodeBuddyAssets/41_2948/2.png',
    arrow: 'assets/CodeBuddyAssets/41_2948/1.svg',
    npc: 'assets/CodeBuddyAssets/41_2948/3.png',
    npc2: 'assets/CodeBuddyAssets/41_2948/4.png',
    type: 'dialogue',
    darkOverlay: true
  },
  // Frame 35 (41_2949): 提示框 - 继续前往下一房间 (红色感叹号)
  {
    bg: 'assets/CodeBuddyAssets/41_2949/4.png',
    arrow: 'assets/CodeBuddyAssets/41_2949/5.png',
    arrowPos: { left: 810, top: 166 },
    avatar: 'assets/CodeBuddyAssets/41_2949/6.png',
    promptBg: 'assets/CodeBuddyAssets/41_2949/1.svg',
    promptDeco1: 'assets/CodeBuddyAssets/41_2949/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2949/3.svg',
    promptDecoPos1: { left: 114, top: 16 },
    promptDecoPos2: { left: 124.15, top: 33.77 },
    promptPos: { left: 67, top: 286 },
    promptText: '继续前往下一房间',
    type: 'prompt',
    showYellow: false,
    showAction: false,
    redExclamation: true  // 标记使用红色感叹号
  },
  // Frame 36 (41_2950): 提示框 - 绿色打勾后消失
  {
    bg: 'assets/CodeBuddyAssets/41_2950/3.png',
    avatar: 'assets/CodeBuddyAssets/41_2950/4.png',
    promptBg: 'assets/CodeBuddyAssets/41_2950/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2950/2.svg',
    promptPos: { left: 51, top: 287 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '继续前往下一房间',
    type: 'prompt',
    greenGlow: true,
    autoHidePrompt: true
  },
  // Frame 37 (41_2951): 对话 - 奥利奥策划 (黑衣人场景)
  {
    bg: 'assets/CodeBuddyAssets/41_2951/12.png',
    type: 'dialogue',
    speaker: '奥利奥策划',
    segments: [{ text: '前面怎么有个黑衣人！朝我跑过来了！', color: '#fff' }],
    charImg: 'assets/CodeBuddyAssets/41_2951/14.png',
    charPos: { left: 224.77, top: 459, width: 230.53, height: 279.38 },
    npcMain: 'assets/CodeBuddyAssets/41_2951/13.png',
    npcMainPos: { left: 1174, top: 420, width: 348, height: 318 },
    darkOverlay: true,
    darkOpacity: 0.53,
    flashlight: true,
    flashlightSvgs: [
      'assets/CodeBuddyAssets/41_2951/1.svg',
      'assets/CodeBuddyAssets/41_2951/2.svg',
      'assets/CodeBuddyAssets/41_2951/3.svg',
      'assets/CodeBuddyAssets/41_2951/4.svg',
      'assets/CodeBuddyAssets/41_2951/5.svg',
      'assets/CodeBuddyAssets/41_2951/6.svg',
      'assets/CodeBuddyAssets/41_2951/7.svg',
      'assets/CodeBuddyAssets/41_2951/8.svg',
      'assets/CodeBuddyAssets/41_2951/9.svg'
    ],
    flashlightPos: { left: 825.04, top: 486.10, rotate: 34 },
    flashlightIcon: 'assets/CodeBuddyAssets/41_2951/10.svg',
    flashlightIconPos: { left: 816, top: 303 }
  },
  // Frame 38 (41_2952): 对话 - 神秘企鹅 (背包客)
  {
    bg: 'assets/CodeBuddyAssets/41_2952/12.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '这个是电子城中的', color: '#fff' },
      { text: '背包客', color: '#FFCC00' },
      { text: '，遇到光仔就会攻击你。', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2952/11.svg',
    charImg: 'assets/CodeBuddyAssets/41_2952/14.png',
    charPos: { left: 224.77, top: 475, width: 230.53, height: 279.38 },
    npcMain: 'assets/CodeBuddyAssets/41_2952/13.png',
    npcMainPos: { left: 1174, top: 436, width: 348, height: 318 },
    npc2: 'assets/CodeBuddyAssets/41_2952/15.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    darkOverlay: true,
    darkOpacity: 0.53,
    flashlight: true,
    flashlightSvgs: [
      'assets/CodeBuddyAssets/41_2952/1.svg',
      'assets/CodeBuddyAssets/41_2952/2.svg',
      'assets/CodeBuddyAssets/41_2952/3.svg',
      'assets/CodeBuddyAssets/41_2952/4.svg',
      'assets/CodeBuddyAssets/41_2952/5.svg',
      'assets/CodeBuddyAssets/41_2952/6.svg',
      'assets/CodeBuddyAssets/41_2952/7.svg',
      'assets/CodeBuddyAssets/41_2952/8.svg',
      'assets/CodeBuddyAssets/41_2952/9.svg'
    ],
    flashlightPos: { left: 825.04, top: 486.10, rotate: 34 },
    flashlightIcon: 'assets/CodeBuddyAssets/41_2952/10.svg',
    flashlightIconPos: { left: 816, top: 303 }
  },
  // Frame 39 (41_2953): 危险场景 - 红色警告光晕
  {
    bg: 'assets/CodeBuddyAssets/41_2953/1.png',
    type: 'danger',
    npcMain: 'assets/CodeBuddyAssets/41_2953/2.png',
    npcMainPos: { left: 1242, top: 420, width: 348, height: 318 },
    dangerGlow: true,
    dangerGlowPos: { left: 649, top: 208, size: 333, rotate: 0 }
  },
  // Frame 40 (41_2954): 对话 - 奥利奥策划 (被攻击)
  {
    bg: 'assets/CodeBuddyAssets/41_2954/2.png',
    type: 'dialogue',
    speaker: '奥利奥策划',
    segments: [{ text: '啊！啊！啊！他给我来了一棍！', color: '#fff' }],
    arrow: 'assets/CodeBuddyAssets/41_2954/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2954/4.png',
    charPos: { left: 224.77, top: 459, width: 230.53, height: 279.38 },
    npcMain: 'assets/CodeBuddyAssets/41_2954/3.png',
    npcMainPos: { left: 1245, top: 420, width: 348, height: 318 },
    darkOverlay: true,
    darkOpacity: 0.58
  },
  // Frame 41 (41_2955): 对话 - 神秘企鹅 (皮外伤)
  {
    bg: 'assets/CodeBuddyAssets/41_2955/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [{ text: '别担心，被他发现是会来攻击你，但都是皮外伤。', color: '#fff' }],
    arrow: 'assets/CodeBuddyAssets/41_2955/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2955/4.png',
    charPos: { left: 224.77, top: 459, width: 230.53, height: 279.38 },
    npcMain: 'assets/CodeBuddyAssets/41_2955/3.png',
    npcMainPos: { left: 1245, top: 420, width: 348, height: 318 },
    npc2: 'assets/CodeBuddyAssets/41_2955/5.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    darkOverlay: true,
    darkOpacity: 0.58
  },
  // Frame 42 (41_2956): 对话 - 神秘企鹅 (拿起武器)
  {
    bg: 'assets/CodeBuddyAssets/41_2956/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '你快拿起', color: '#fff' },
      { text: '武器', color: '#FFCC00' },
      { text: '！击败他，要是被击倒身上的所有武器都会掉落。', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2956/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2956/4.png',
    charPos: { left: 224.77, top: 459, width: 230.53, height: 279.38 },
    npcMain: 'assets/CodeBuddyAssets/41_2956/3.png',
    npcMainPos: { left: 1245, top: 420, width: 348, height: 318 },
    npc2: 'assets/CodeBuddyAssets/41_2956/5.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    darkOverlay: true,
    darkOpacity: 0.58
  },
  // Frame 43 (41_2957): 战斗教程弹窗 - 3s后可关闭
  {
    bg: 'assets/CodeBuddyAssets/41_2957/1.png',
    type: 'tutorial',
    tutorialImg: 'assets/CodeBuddyAssets/41_2957/3.png',
    tutorialTitle: '战斗',
    tutorialText: '击败敌人后可以获取其遗漏的物资。不慎被击败将失去所有物资，请注意安全。',
    tutorialHint: '3s后可关闭页面',
    npcMain: 'assets/CodeBuddyAssets/41_2957/2.png',
    npcMainPos: { left: 1245, top: 420, width: 348, height: 318 },
    darkOverlay: true,
    darkOpacity: 0.58,
    autoClose: 3000,
    noTransition: true
  },
  // Frame 44 (41_2958): 战斗教程弹窗 - 点击关闭
  {
    bg: 'assets/CodeBuddyAssets/41_2958/1.png',
    type: 'tutorial',
    tutorialImg: 'assets/CodeBuddyAssets/41_2958/3.png',
    tutorialTitle: '战斗',
    tutorialText: '击败敌人后可以获取其遗漏的物资。不慎被击败将失去所有物资，请注意安全。',
    tutorialHint: '点击屏幕关闭页面',
    npcMain: 'assets/CodeBuddyAssets/41_2958/2.png',
    npcMainPos: { left: 1245, top: 394, width: 348, height: 318 },
    darkOverlay: true,
    darkOpacity: 0.58
  },
  // Frame 45 (41_2959): 对话 - 神秘企鹅 (攻击)
  {
    bg: 'assets/CodeBuddyAssets/41_2959/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [{ text: '你快拿起武器！攻击他！', color: '#fff' }],
    arrow: 'assets/CodeBuddyAssets/41_2959/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2959/4.png',
    charPos: { left: 224.77, top: 459, width: 230.53, height: 279.38 },
    npcMain: 'assets/CodeBuddyAssets/41_2959/3.png',
    npcMainPos: { left: 1245, top: 420, width: 348, height: 318 },
    npc2: 'assets/CodeBuddyAssets/41_2959/5.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    darkOverlay: true,
    darkOpacity: 0.58
  },
  // Frame 46 (41_2961): 提示框 - 使用武器击败怪物 (红色感叹号)
  {
    bg: 'assets/CodeBuddyAssets/41_2961/4.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2961/6.png',
    promptBg: 'assets/CodeBuddyAssets/41_2961/1.svg',
    promptDeco1: 'assets/CodeBuddyAssets/41_2961/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2961/3.svg',
    promptDecoPos1: { left: 114, top: 16 },
    promptDecoPos2: { left: 124.15, top: 33.77 },
    promptPos: { left: 32, top: 296 },
    promptText: '使用武器击败怪物',
    npcMain: 'assets/CodeBuddyAssets/41_2961/5.png',
    npcMainPos: { left: 1245, top: 398, width: 348, height: 318 },
    darkOverlay: true,
    darkOpacity: 0.58,
    redExclamation: true,
    weaponSelect: true,
    weaponImg: 'assets/CodeBuddyAssets/41_2961/8.png',
    weaponPos: { left: 579, top: 667, width: 183, height: 57 },
    weaponArrow: 'assets/CodeBuddyAssets/41_2961/9.png',
    weaponArrowPos: { left: 734, top: 695.97, rotate: -45 }
  },
  // Frame 47 (41_2962): 提示框 - 攻击敌人 (黄色高亮)
  {
    bg: 'assets/CodeBuddyAssets/41_2962/4.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2962/6.png',
    promptBg: 'assets/CodeBuddyAssets/41_2962/1.svg',
    promptDeco1: 'assets/CodeBuddyAssets/41_2962/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2962/3.svg',
    promptDecoPos1: { left: 114, top: 16 },
    promptDecoPos2: { left: 124.15, top: 33.77 },
    promptPos: { left: 32, top: 286 },
    promptText: '使用武器击败怪物',
    npcMain: 'assets/CodeBuddyAssets/41_2962/5.png',
    npcMainPos: { left: 1245, top: 420, width: 348, height: 318 },
    darkOverlay: true,
    darkOpacity: 0.58,
    redExclamation: true,
    attackTarget: true,
    attackImg: 'assets/CodeBuddyAssets/41_2962/7.png',
    attackPos: { left: 1333, top: 508, width: 135, height: 137 },
    attackArrow: 'assets/CodeBuddyAssets/41_2962/8.png',
    attackArrowPos: { left: 1396, top: 627.14, rotate: -23 }
  },
  // Frame 48 (41_2963): 提示框 - 绿色打勾 (胜利)
  {
    bg: 'assets/CodeBuddyAssets/41_2963/3.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2963/5.png',
    promptBg: 'assets/CodeBuddyAssets/41_2963/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2963/2.svg',
    promptPos: { left: 85, top: 287 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '使用武器击败怪物',
    greenGlow: true,
    victoryBanner: 'assets/CodeBuddyAssets/41_2963/4.png',
    victoryPos: { left: 829, top: 241, width: 297, height: 91 },
    victoryNoAnim: true
  },
  // Frame 49 (41_2964): 对话 - 奥利奥策划 (菜狗甲)
  {
    bg: 'assets/CodeBuddyAssets/41_2964/2.png',
    type: 'dialogue',
    speaker: '奥利奥策划',
    segments: [
      { text: '这只怪怎么掉落了个', color: '#fff' },
      { text: '菜狗甲', color: '#FFCC00' },
      { text: '？', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2964/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2964/4.png',
    charPos: { left: 224.77, top: 459, width: 230.53, height: 279.38 },
    victoryBanner: 'assets/CodeBuddyAssets/41_2964/3.png',
    victoryPos: { left: 793, top: 245, width: 297, height: 91 },
    victoryNoAnim: true,
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 50 (41_2965): 对话 - 神秘企鹅 (装备说明)
  {
    bg: 'assets/CodeBuddyAssets/41_2965/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '这可是好东西啊！可以穿在身上', color: '#fff' },
      { text: '减少', color: '#FFCC00' },
      { text: '攻击对你的', color: '#fff' },
      { text: '伤害', color: '#FFCC00' },
      { text: '！', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2965/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2965/4.png',
    charPos: { left: 224.77, top: 459, width: 230.53, height: 279.38 },
    npc2: 'assets/CodeBuddyAssets/41_2965/5.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    victoryBanner: 'assets/CodeBuddyAssets/41_2965/3.png',
    victoryPos: { left: 793, top: 245, width: 297, height: 91 },
    victoryNoAnim: true,
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 51 (41_2966): 装备选择高亮 (菜狗甲)
  {
    bg: 'assets/CodeBuddyAssets/41_2966/1.png',
    type: 'equipSelect',
    victoryBanner: 'assets/CodeBuddyAssets/41_2966/2.png',
    victoryPos: { left: 793, top: 245, width: 297, height: 91 },
    victoryNoAnim: true,
    equipImg: 'assets/CodeBuddyAssets/41_2966/3.png',
    equipPos: { left: 1042, top: 249, width: 40, height: 85 },
    equipArrow: 'assets/CodeBuddyAssets/41_2966/4.png',
    equipArrowPos: { left: 1062, top: 327.14, rotate: -23 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 52 (41_2967): 提示框 - 继续前往下一房间 (红色感叹号)
  {
    bg: 'assets/CodeBuddyAssets/41_2967/4.png',
    type: 'prompt',
    arrow: 'assets/CodeBuddyAssets/41_2967/5.png',
    arrowPos: { left: 810, top: 166 },
    avatar: 'assets/CodeBuddyAssets/41_2967/6.png',
    promptBg: 'assets/CodeBuddyAssets/41_2967/1.svg',
    promptDeco1: 'assets/CodeBuddyAssets/41_2967/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2967/3.svg',
    promptDecoPos1: { left: 114, top: 16 },
    promptDecoPos2: { left: 124.15, top: 33.77 },
    promptPos: { left: 67, top: 286 },
    promptText: '继续前往下一房间',
    npcMain: 'assets/CodeBuddyAssets/41_2967/7.png',
    npcMainPos: { left: 1151, top: 391, width: 348, height: 318 },
    redExclamation: true
  },
  // Frame 53 (41_2968): 提示框 - 继续前往下一房间 (绿色打勾)
  {
    bg: 'assets/CodeBuddyAssets/41_2968/3.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2968/4.png',
    promptBg: 'assets/CodeBuddyAssets/41_2968/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2968/2.svg',
    promptPos: { left: 109, top: 285 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '继续前往下一房间',
    npcMain: 'assets/CodeBuddyAssets/41_2968/5.png',
    npcMainPos: { left: 1175, top: 422, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2968/6.png',
    npcHeadPos: { left: 1266, top: 537, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2968/7.png',
    bottomArrowPos: { left: 591, top: 644, width: 161, height: 53 },
    greenGlow: true,
    autoHidePrompt: true
  },
  // Frame 54 (41_2969): 对话 - 奥利奥策划 (远程武器)
  {
    bg: 'assets/CodeBuddyAssets/41_2969/15.png',
    type: 'dialogue',
    speaker: '奥利奥策划',
    segments: [
      { text: '怎么又是黑衣人？但是武器好像不一样！是', color: '#fff' },
      { text: '远程武器', color: '#FFCC00' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2969/14.svg',
    charImg: 'assets/CodeBuddyAssets/41_2969/19.png',
    charPos: { left: 224.77, top: 466, width: 230.53, height: 279.38 },
    npcMain: 'assets/CodeBuddyAssets/41_2969/16.png',
    npcMainPos: { left: 1176, top: 422, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2969/17.png',
    npcHeadPos: { left: 1267, top: 537, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2969/18.png',
    bottomArrowPos: { left: 592, top: 644, width: 161, height: 53 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 55 (41_2970): 对话 - 神秘企鹅 (战斗力爆棚)
  {
    bg: 'assets/CodeBuddyAssets/41_2970/15.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '你现在手持武器，身穿护甲，战斗力爆棚', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2970/14.svg',
    charImg: 'assets/CodeBuddyAssets/41_2970/19.png',
    charPos: { left: 224.77, top: 452, width: 230.53, height: 279.38 },
    npc2: 'assets/CodeBuddyAssets/41_2970/20.png',
    npc2Pos: { left: 1108.46, top: 512, width: 185.38, height: 213.62 },
    npcMain: 'assets/CodeBuddyAssets/41_2970/16.png',
    npcMainPos: { left: 1176, top: 422, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2970/17.png',
    npcHeadPos: { left: 1267, top: 537, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2970/18.png',
    bottomArrowPos: { left: 592, top: 644, width: 161, height: 53 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 56 (41_2971): 对话 - 神秘企鹅 (解决它)
  {
    bg: 'assets/CodeBuddyAssets/41_2971/15.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '让我看到你的实力，解决它。', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2971/14.svg',
    charImg: 'assets/CodeBuddyAssets/41_2971/19.png',
    charPos: { left: 224.77, top: 458, width: 230.53, height: 279.38 },
    npc2: 'assets/CodeBuddyAssets/41_2971/20.png',
    npc2Pos: { left: 1108.46, top: 518, width: 185.38, height: 213.62 },
    npcMain: 'assets/CodeBuddyAssets/41_2971/16.png',
    npcMainPos: { left: 1176, top: 422, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2971/17.png',
    npcHeadPos: { left: 1267, top: 537, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2971/18.png',
    bottomArrowPos: { left: 592, top: 644, width: 161, height: 53 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 57 (41_2972): 提示框 - 击败怪物 (红色感叹号)
  {
    bg: 'assets/CodeBuddyAssets/41_2972/17.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2972/21.png',
    promptBg: 'assets/CodeBuddyAssets/41_2972/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2972/15.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2972/16.svg',
    promptPos: { left: 83, top: 273 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '击败怪物',
    npcMain: 'assets/CodeBuddyAssets/41_2972/18.png',
    npcMainPos: { left: 1175, top: 422, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2972/19.png',
    npcHeadPos: { left: 1266, top: 537, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2972/20.png',
    bottomArrowPos: { left: 591, top: 644, width: 161, height: 53 },
    redExclamation: true
  },
  // Frame 58 (41_2973): 提示框 - 击败怪物 (绿色打勾+胜利横幅高亮)
  {
    bg: 'assets/CodeBuddyAssets/41_2973/3.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2973/8.png',
    promptBg: 'assets/CodeBuddyAssets/41_2973/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2973/2.svg',
    promptPos: { left: 56, top: 265 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '击败怪物',
    greenGlow: true,
    victoryBanner: 'assets/CodeBuddyAssets/41_2973/7.png',
    victoryPos: { left: 793, top: 241, width: 287, height: 93 },
    victoryHighlight: true,
    highlightArrow: 'assets/CodeBuddyAssets/41_2973/9.png',
    highlightArrowPos: { left: 1007, top: 298, width: 181, height: 154 },
    npcMain: 'assets/CodeBuddyAssets/41_2973/4.png',
    npcMainPos: { left: 1225, top: 399, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2973/5.png',
    npcHeadPos: { left: 1316, top: 514, width: 131, height: 133 },
    darkOverlay: true,
    darkOpacity: 0.58
  },
  // Frame 59 (41_2974): 对话 - 神秘企鹅 (面包车模型)
  {
    bg: 'assets/CodeBuddyAssets/41_2974/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '居然是面包车模型，这个除了售卖以外还可以摆放在', color: '#fff' },
      { text: '快乐老家', color: '#FFCC00' },
      { text: '，你真是气运之子', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2974/1.svg',
    npc2: 'assets/CodeBuddyAssets/41_2974/5.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    npcMain: 'assets/CodeBuddyAssets/41_2974/3.png',
    npcMainPos: { left: 1225, top: 399, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2974/4.png',
    npcHeadPos: { left: 1316, top: 514, width: 131, height: 133 },
    darkOverlay: true,
    darkOpacity: 0.58
  },
  // Frame 60 (41_2975): 提示框 - 继续前往下一房间 (带漂浮物品)
  {
    bg: 'assets/CodeBuddyAssets/41_2975/4.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2975/6.png',
    promptBg: 'assets/CodeBuddyAssets/41_2975/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2975/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2975/3.svg',
    promptPos: { left: 67, top: 286 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '继续前往下一房间',
    npcMain: 'assets/CodeBuddyAssets/41_2975/7.png',
    npcMainPos: { left: 1151, top: 391, width: 348, height: 318 },
    floatingItem: 'assets/CodeBuddyAssets/41_2975/5.png',
    floatingItemPos: { left: 810, top: 166, width: 227, height: 170 },
    redExclamation: true
  },
  // Frame 61 (41_2976): 提示框 - 继续前往下一房间 (绿色打勾)
  {
    bg: 'assets/CodeBuddyAssets/41_2976/3.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2976/4.png',
    promptBg: 'assets/CodeBuddyAssets/41_2976/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2976/2.svg',
    promptPos: { left: 98, top: 286 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '继续前往下一房间',
    greenGlow: true,
    npcMain: 'assets/CodeBuddyAssets/41_2976/5.png',
    npcMainPos: { left: 1202, top: 423, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2976/6.png',
    npcHeadPos: { left: 1293, top: 538, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2976/7.png',
    bottomArrowPos: { left: 590, top: 650, width: 161, height: 53 },
    autoHidePrompt: true
  },
  // Frame 62 (41_2977): 对话 - 神秘企鹅 (高价值宝箱)
  {
    bg: 'assets/CodeBuddyAssets/41_2977/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '这个房间居然有高价值的宝箱！ 咱们真的是太幸运了，去把宝箱拿来！', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2977/1.svg',
    npcMain: 'assets/CodeBuddyAssets/41_2977/3.png',
    npcMainPos: { left: 1202, top: 423, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2977/4.png',
    npcHeadPos: { left: 1293, top: 538, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2977/5.png',
    bottomArrowPos: { left: 590, top: 650, width: 161, height: 53 },
    bigArrow: 'assets/CodeBuddyAssets/41_2977/6.png',
    bigArrowPos: { left: 768, top: 22 },
    npc2: 'assets/CodeBuddyAssets/41_2977/7.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 63 (41_2978): 对话 - 奥利奥策划 (这么高的位置)
  {
    bg: 'assets/CodeBuddyAssets/41_2978/2.png',
    type: 'dialogue',
    speaker: '奥利奥策划',
    segments: [
      { text: '啊？这么高的位置！我怎么上去？', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2978/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2978/7.png',
    charPos: { left: 248.78, top: 394, width: 281.44, height: 341.08 },
    npcMain: 'assets/CodeBuddyAssets/41_2978/3.png',
    npcMainPos: { left: 1202, top: 423, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2978/4.png',
    npcHeadPos: { left: 1293, top: 538, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2978/5.png',
    bottomArrowPos: { left: 590, top: 650, width: 161, height: 53 },
    bigArrow: 'assets/CodeBuddyAssets/41_2978/6.png',
    bigArrowPos: { left: 768, top: 22 },
    npc2: 'assets/CodeBuddyAssets/41_2978/8.png',
    npc2Pos: { left: 1108.46, top: 565, width: 146.96, height: 169.35 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 64 (41_2979): 对话 - 神秘企鹅 (楼梯爬上去)
  {
    bg: 'assets/CodeBuddyAssets/41_2979/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '你看那面墙上有个楼梯，你从这儿爬上去', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2979/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2979/7.png',
    charPos: { left: 224.77, top: 459, width: 230.53, height: 279.38 },
    npcMain: 'assets/CodeBuddyAssets/41_2979/3.png',
    npcMainPos: { left: 1202, top: 423, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2979/4.png',
    npcHeadPos: { left: 1293, top: 538, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2979/5.png',
    bottomArrowPos: { left: 590, top: 650, width: 161, height: 53 },
    bigArrow: 'assets/CodeBuddyAssets/41_2979/6.png',
    bigArrowPos: { left: 768, top: 22 },
    npc2: 'assets/CodeBuddyAssets/41_2979/8.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 65 (41_2980): 对话 - 奥利奥策划 (太危险了)
  {
    bg: 'assets/CodeBuddyAssets/41_2980/2.png',
    type: 'dialogue',
    speaker: '奥利奥策划',
    segments: [
      { text: '（吃惊）这也太危险了吧！万一摔下来屁股岂不是要开花了！', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2980/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2980/7.png',
    charPos: { left: 248.78, top: 394, width: 281.44, height: 341.08 },
    npcMain: 'assets/CodeBuddyAssets/41_2980/3.png',
    npcMainPos: { left: 1202, top: 423, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2980/4.png',
    npcHeadPos: { left: 1293, top: 538, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2980/5.png',
    bottomArrowPos: { left: 590, top: 650, width: 161, height: 53 },
    bigArrow: 'assets/CodeBuddyAssets/41_2980/6.png',
    bigArrowPos: { left: 768, top: 22 },
    npc2: 'assets/CodeBuddyAssets/41_2980/8.png',
    npc2Pos: { left: 1108.46, top: 565, width: 146.96, height: 169.35 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 66 (41_2981): 对话 - 神秘企鹅 (富贵险中求)
  {
    bg: 'assets/CodeBuddyAssets/41_2981/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '（不以为意）熟话说得好，富贵险中求！靠近那个楼梯就可以爬上去了！', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2981/1.svg',
    charImg: 'assets/CodeBuddyAssets/41_2981/7.png',
    charPos: { left: 224.77, top: 459, width: 230.53, height: 279.38 },
    npcMain: 'assets/CodeBuddyAssets/41_2981/3.png',
    npcMainPos: { left: 1202, top: 423, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2981/4.png',
    npcHeadPos: { left: 1293, top: 538, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2981/5.png',
    bottomArrowPos: { left: 590, top: 650, width: 161, height: 53 },
    bigArrow: 'assets/CodeBuddyAssets/41_2981/6.png',
    bigArrowPos: { left: 768, top: 22 },
    npc2: 'assets/CodeBuddyAssets/41_2981/8.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 67 (41_2982): 提示框 - 靠近楼梯爬上去 (红色感叹号+星光粒子)
  {
    bg: 'assets/CodeBuddyAssets/41_2982/42.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2982/47.png',
    promptBg: 'assets/CodeBuddyAssets/41_2982/39.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2982/40.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2982/41.svg',
    promptPos: { left: 83, top: 286 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '靠近楼梯爬上去',
    npcMain: 'assets/CodeBuddyAssets/41_2982/43.png',
    npcMainPos: { left: 1202, top: 423, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2982/44.png',
    npcHeadPos: { left: 1293, top: 538, width: 131, height: 133 },
    bottomArrow: 'assets/CodeBuddyAssets/41_2982/45.png',
    bottomArrowPos: { left: 590, top: 650, width: 161, height: 53 },
    bigArrow: 'assets/CodeBuddyAssets/41_2982/46.png',
    bigArrowPos: { left: 768, top: 22 },
    redExclamation: true
  },
  // Frame 68 (41_2983): 提示框 - 靠近楼梯爬上去 (带高亮选框+暗色遮罩)
  {
    bg: 'assets/CodeBuddyAssets/41_2983/7.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2983/10.png',
    promptBg: 'assets/CodeBuddyAssets/41_2983/4.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2983/5.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2983/6.svg',
    promptPos: { left: 31, top: 275 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '靠近楼梯爬上去',
    redExclamation: true,
    darkOverlay: true,
    darkOpacity: 0.71,
    victoryBanner: 'assets/CodeBuddyAssets/41_2983/9.png',
    victoryPos: { left: 919, top: 299, width: 267, height: 58 },
    highlightArrow: 'assets/CodeBuddyAssets/41_2983/11.png',
    highlightArrowPos: { left: 1170, top: 328, width: 181, height: 154 }
  },
  // Frame 69 (41_2984): 提示框 - 靠近楼梯爬上去 (红色感叹号+NPC高亮)
  {
    bg: 'assets/CodeBuddyAssets/41_2984/4.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2984/7.png',
    promptBg: 'assets/CodeBuddyAssets/41_2984/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2984/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2984/3.svg',
    promptPos: { left: 49, top: 284 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '靠近楼梯爬上去',
    redExclamation: true,
    darkOverlay: true,
    darkOpacity: 0.71,
    npcMain: 'assets/CodeBuddyAssets/41_2984/6.png',
    npcMainPos: { left: 1284, top: 353, width: 348, height: 318 },
    attackTarget: true,
    attackImg: 'assets/CodeBuddyAssets/41_2984/9.png',
    attackPos: { left: 1388, top: 481, width: 140, height: 139 },
    attackArrow: 'assets/CodeBuddyAssets/41_2984/8.png',
    attackArrowPos: { left: 1485, top: 551, rotate: -23 },
    victoryBanner: 'assets/CodeBuddyAssets/41_2984/5.png',
    victoryPos: { left: 936, top: 353, width: 234, height: 51 }
  },
  // Frame 70 (41_2985): 提示框 - 靠近楼梯爬上去 (绿色打勾)
  {
    bg: 'assets/CodeBuddyAssets/41_2985/3.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2985/6.png',
    promptBg: 'assets/CodeBuddyAssets/41_2985/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2985/2.svg',
    promptPos: { left: 85, top: 278 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '靠近楼梯爬上去',
    greenGlow: true,
    npcMain: 'assets/CodeBuddyAssets/41_2985/4.png',
    npcMainPos: { left: 1318, top: 426, width: 348, height: 318 },
    npcHead: 'assets/CodeBuddyAssets/41_2985/5.png',
    npcHeadPos: { left: 1402, top: 536, width: 140, height: 139 },
    highlightArrow: 'assets/CodeBuddyAssets/41_2985/7.png',
    highlightArrowPos: { left: 1170, top: 177, width: 227, height: 170 },
    autoHidePrompt: true
  },
  // Frame 71 (41_2986): 提示框 - 打开高价值宝箱 (红色感叹号)
  {
    bg: 'assets/CodeBuddyAssets/41_2986/4.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2986/5.png',
    promptBg: 'assets/CodeBuddyAssets/41_2986/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2986/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2986/3.svg',
    promptPos: { left: 85, top: 288 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '打开高价值宝箱',
    redExclamation: true
  },
  // Frame 72 (41_2987): 提示框 - 打开高价值宝箱 (带高亮选框+暗色遮罩)
  {
    bg: 'assets/CodeBuddyAssets/41_2987/6.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2987/9.png',
    promptBg: 'assets/CodeBuddyAssets/41_2987/3.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2987/4.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2987/5.svg',
    promptPos: { left: 85, top: 288 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '打开高价值宝箱',
    redExclamation: true,
    victoryBanner: 'assets/CodeBuddyAssets/41_2987/7.png',
    victoryPos: { left: 964, top: 374, width: 310, height: 63 },
    highlightArrow: 'assets/CodeBuddyAssets/41_2987/8.png',
    highlightArrowPos: { left: 1007, top: 412, width: 181, height: 154 }
  },
  // Frame 73 (41_2988): 提示框 - 打开高价值宝箱 (绿色打勾+物品展示)
  {
    bg: 'assets/CodeBuddyAssets/41_2988/7.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2988/8.png',
    promptBg: 'assets/CodeBuddyAssets/41_2988/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2988/2.svg',
    promptPos: { left: 85, top: 286 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '打开高价值宝箱',
    greenGlow: true,
    autoHidePrompt: true
  },
  // Frame 74 (41_2989): 物品选中 - 高亮选中宝箱物品
  {
    bg: 'assets/CodeBuddyAssets/41_2989/6.png',
    type: 'itemSelect',
    darkOverlay: true,
    darkOpacity: 0.58,
    selectedItem: 'assets/CodeBuddyAssets/41_2989/8.png',
    selectedItemPos: { left: 529.50, top: 345, width: 221, height: 78 },
    itemPreview: 'assets/CodeBuddyAssets/41_2989/9.png',
    itemPreviewPos: { left: 595, top: 434, width: 181, height: 154 }
  },
  // Frame 75 (41_2990): 对话 - 神秘企鹅 (金瓜蛋子)
  {
    bg: 'assets/CodeBuddyAssets/41_2990/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '哇塞！！！ 居然是', color: '#fff' },
      { text: '金瓜蛋子', color: '#FFCC00' },
      { text: '，这个宝贝价值', color: '#fff' },
      { text: '160000', color: '#FFCC00' },
      { text: '！你真走运', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2990/1.svg',
    npc2: 'assets/CodeBuddyAssets/41_2990/3.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 76 (41_2991): 对话 - 神秘企鹅 (快走标记出口)
  {
    bg: 'assets/CodeBuddyAssets/41_2991/2.png',
    type: 'dialogue',
    speaker: '神秘企鹅',
    segments: [
      { text: '事不宜迟！咱们快走！以免被其他人或者怪物袭击，你现在可是个香饽饽！标记一下', color: '#fff' },
      { text: '出口', color: '#FFCC00' },
      { text: '撤离！', color: '#fff' }
    ],
    arrow: 'assets/CodeBuddyAssets/41_2991/1.svg',
    npc2: 'assets/CodeBuddyAssets/41_2991/3.png',
    npc2Pos: { left: 1108.46, top: 519, width: 185.38, height: 213.62 },
    darkOverlay: true,
    darkOpacity: 0.53
  },
  // Frame 77 (41_2992): 地图选中 - 标记出口位置 (暗色遮罩)
  {
    bg: 'assets/CodeBuddyAssets/41_2992/1.png',
    type: 'itemSelect',
    darkOverlay: true,
    darkOpacity: 0.53,
    selectedItem: 'assets/CodeBuddyAssets/41_2992/2.png',
    selectedItemPos: { left: 76, top: 63, width: 228, height: 212 },
    itemPreview: 'assets/CodeBuddyAssets/41_2992/3.png',
    itemPreviewPos: { left: 213, top: 256, width: 181, height: 154 }
  },
  // Frame 78 (50_4324): 地图选择 - 玩家位置高亮 (暗色遮罩+头像标记)
  {
    bg: 'assets/CodeBuddyAssets/50_4324/3.png',
    type: 'itemSelect',
    darkOverlay: true,
    darkOpacity: 0.53,
    selectedItem: 'assets/CodeBuddyAssets/50_4324/4.png',
    selectedItemPos: { left: 113, top: 665, width: 65, height: 63 },
    itemPreview: 'assets/CodeBuddyAssets/50_4324/5.png',
    itemPreviewPos: { left: 178, top: 727.68, width: 181, height: 154 }
  },
  // Frame 79 (50_4325): 地图选择 - 出口标记高亮 (暗色遮罩+指示箭头)
  {
    bg: 'assets/CodeBuddyAssets/50_4325/4.png',
    type: 'itemSelect',
    darkOverlay: true,
    darkOpacity: 0.53,
    selectedItem: 'assets/CodeBuddyAssets/50_4325/3.svg',
    selectedItemPos: { left: 12, top: 28, width: 100, height: 96 },
    itemPreview: 'assets/CodeBuddyAssets/50_4325/5.png',
    itemPreviewPos: { left: 40, top: 121.79, width: 120, height: 102 }
  },
  // Frame 80 (41_2995): 提示框 - 跟随指引从出口离开 (红色感叹号+箭头)
  {
    bg: 'assets/CodeBuddyAssets/41_2995/4.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2995/6.png',
    promptBg: 'assets/CodeBuddyAssets/41_2995/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2995/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_2995/3.svg',
    promptPos: { left: 93, top: 278 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '跟随指引从出口离开',
    arrow: 'assets/CodeBuddyAssets/41_2995/5.png',
    arrowPos: { left: 557, top: 193 },
    redExclamation: true
  },
  // Frame 81 (45_3713): 提示框 - 跟随指引从出口离开 (暗色遮罩+传送高亮)
  {
    bg: 'assets/CodeBuddyAssets/45_3713/7.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/45_3713/8.png',
    promptBg: 'assets/CodeBuddyAssets/45_3713/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/45_3713/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/45_3713/3.svg',
    promptPos: { left: 93, top: 306 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '跟随指引从出口离开',
    redExclamation: true,
    darkOverlay: true,
    darkOpacity: 0.53,
    victoryBanner: 'assets/CodeBuddyAssets/45_3713/9.png',
    victoryPos: { left: 877, top: 315, width: 240, height: 50 },
    highlightArrow: 'assets/CodeBuddyAssets/45_3713/10.png',
    highlightArrowPos: { left: 974, top: 340, width: 181, height: 154 }
  },
  // Frame 82 (41_2996): 提示框 - 跟随指引从出口离开 (绿色打勾)
  {
    bg: 'assets/CodeBuddyAssets/41_2996/3.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_2996/4.png',
    promptBg: 'assets/CodeBuddyAssets/41_2996/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_2996/2.svg',
    promptPos: { left: 93, top: 291 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '跟随指引从出口离开',
    greenGlow: true,
    arrow: 'assets/CodeBuddyAssets/41_2996/5.png',
    arrowPos: { left: 909, top: 12 },
    autoHidePrompt: true
  },
  // Frame 83 (41_2998): 撤离教程弹窗 - 倒计时自动关闭
  {
    bg: 'assets/CodeBuddyAssets/41_2998/1.png',
    type: 'tutorial',
    tutorialImg: 'assets/CodeBuddyAssets/41_2998/2.png',
    tutorialTitle: '撤离',
    tutorialText: '寻找冒烟撤离点，靠近撤离点并等待读秒结束，即可携带物资安全撤离。',
    tutorialHint: '3s后可关闭页面',
    darkOverlay: true,
    darkOpacity: 0.58,
    autoClose: 3000,
    noTransition: true
  },
  // Frame 84 (41_2999): 撤离教程弹窗 - 点击关闭
  {
    bg: 'assets/CodeBuddyAssets/41_2999/1.png',
    type: 'tutorial',
    tutorialImg: 'assets/CodeBuddyAssets/41_2999/2.png',
    tutorialTitle: '撤离',
    tutorialText: '寻找冒烟撤离点，靠近撤离点并等待读秒结束，即可携带物资安全撤离。',
    tutorialHint: '点击屏幕关闭页面',
    darkOverlay: true,
    darkOpacity: 0.58
  },
  // Frame 85 (41_3000): 提示框 - 撤离倒计时结束前前往撤离点撤离 (红色感叹号+箭头)
  {
    bg: 'assets/CodeBuddyAssets/41_3000/4.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_3000/6.png',
    promptBg: 'assets/CodeBuddyAssets/41_3000/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_3000/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_3000/3.svg',
    promptPos: { left: 66, top: 266 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '撤离倒计时结束前\n前往撤离点撤离',
    arrow: 'assets/CodeBuddyAssets/41_3000/5.png',
    arrowPos: { left: 918, top: 0 },
    redExclamation: true
  },
  // Frame 86 (41_3001): 提示框 - 撤离倒计时结束前前往撤离点撤离 (红色感叹号)
  {
    bg: 'assets/CodeBuddyAssets/41_3001/4.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/41_3001/5.png',
    promptBg: 'assets/CodeBuddyAssets/41_3001/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/41_3001/2.svg',
    promptDeco2: 'assets/CodeBuddyAssets/41_3001/3.svg',
    promptPos: { left: 98, top: 271 },
    promptDecoPos: { left: 114, top: 16 },
    promptDeco2Pos: { left: 124.15, top: 33.77 },
    promptText: '撤离倒计时结束前\n前往撤离点撤离',
    redExclamation: true
  },
  // Frame 87 (148_3230): 提示框 - 撤离倒计时结束前前往撤离点撤离 (绿色打勾)
  {
    bg: 'assets/CodeBuddyAssets/148_3230/3.png',
    type: 'prompt',
    avatar: 'assets/CodeBuddyAssets/148_3230/4.png',
    promptBg: 'assets/CodeBuddyAssets/148_3230/1.svg',
    promptDeco: 'assets/CodeBuddyAssets/148_3230/2.svg',
    promptPos: { left: 75, top: 254 },
    promptDecoPos: { left: 115, top: 29 },
    promptText: '撤离倒计时结束前\n前往撤离点撤离',
    greenGlow: true,
    autoHidePrompt: true
  }
];

function transitionToFrame24() {
  // 直接切换，不使用渐隐效果
  guideScene.style.transition = 'none';
  guideScene.style.opacity = '0';
  guideScene.style.pointerEvents = 'none';
  guideScene.style.visibility = 'hidden';  // 确保完全隐藏
  
  // 隐藏 guide 场景的 gold arrow
  const goldArrow = document.querySelector('.guide-gold-arrow');
  if (goldArrow) {
    goldArrow.classList.remove('active');
    goldArrow.style.opacity = '0';
  }
  
  // 隐藏 guide 场景的角色图片 (784x461 和 227x170)
  const rightChar = document.querySelector('.guide-right-char');
  const sideChar = document.querySelector('.guide-side-char');
  if (rightChar) {
    rightChar.classList.remove('active');
    rightChar.style.opacity = '0';
  }
  if (sideChar) {
    sideChar.classList.remove('active');
    sideChar.style.opacity = '0';
  }
  
  // 立即显示 Frame 24 场景
  frame24Scene.classList.add('active');
  frame24Active = true;
  frame24Step = 0;
  applyFrame24Step(0);
}

function applyFrame24Step(step) {
  if (step >= frame24Dialogues.length) { 
    finished = true; 
    return; 
  }
  
  const s = frame24Dialogues[step];
  frame24Transitioning = true;

  // 直接切换背景，不使用黑屏过渡
  frame24Bg.src = s.bg;
  frame24Bg.onload = () => {
    frame24Transitioning = false;
  };
  if (frame24Bg.complete) {
    frame24Transitioning = false;
  }

  // Reset all elements (except avatar for prompt/action continuity)
  frame24YellowZone.classList.remove('visible', 'click-flash');
  frame24ActionWrap.classList.remove('visible');
  frame24EnterBtn.classList.remove('visible');
  frame24Teleport.classList.remove('visible');
  frame24BigArrow.classList.remove('visible');  // 重置大箭头
  frame24Arrow.classList.remove('visible');     // 重置小箭头
  
  // 重置物品选择元素
  const itemOverlay = document.getElementById('frame24ItemSelectOverlay');
  const itemWrap = document.getElementById('frame24ItemSelectWrap');
  const itemPreview = document.getElementById('frame24ItemPreview');
  if (itemOverlay) itemOverlay.classList.remove('visible');
  if (itemWrap) itemWrap.classList.remove('visible');
  if (itemPreview) itemPreview.classList.remove('visible');
  
  // 重置手电筒和对话角色元素
  const flashlightWrap = document.getElementById('frame24FlashlightWrap');
  const flashlightIcon = document.getElementById('frame24FlashlightIcon');
  const dialogueChar = document.getElementById('frame24DialogueChar');
  if (flashlightWrap) flashlightWrap.classList.remove('visible');
  if (flashlightIcon) flashlightIcon.classList.remove('visible');
  if (dialogueChar) dialogueChar.classList.remove('visible');
  
  // 重置危险光晕元素
  const dangerGlow = document.getElementById('frame24DangerGlow');
  if (dangerGlow) dangerGlow.classList.remove('visible');
  
  // 重置教程弹窗元素
  const tutorialModal = document.getElementById('frame24TutorialModal');
  if (tutorialModal) tutorialModal.classList.remove('visible');
  
  // 重置倒计时状态
  if (frame24CountdownTimer) {
    clearInterval(frame24CountdownTimer);
    frame24CountdownTimer = null;
  }
  frame24CountdownLocked = false;
  
  // 重置武器选择元素
  const weaponSelect = document.getElementById('frame24WeaponSelect');
  const weaponArrow = document.getElementById('frame24WeaponArrow');
  if (weaponSelect) weaponSelect.classList.remove('visible');
  if (weaponArrow) weaponArrow.classList.remove('visible');
  
  // 重置攻击目标元素
  const attackTarget = document.getElementById('frame24AttackTarget');
  const attackArrowEl = document.getElementById('frame24AttackArrow');
  if (attackTarget) attackTarget.classList.remove('visible');
  if (attackArrowEl) attackArrowEl.classList.remove('visible');
  
  // 重置胜利横幅元素
  const victoryBanner = document.getElementById('frame24VictoryBanner');
  if (victoryBanner) victoryBanner.classList.remove('visible', 'no-anim', 'highlight');
  
  // 重置装备选择元素
  const equipSelect = document.getElementById('frame24EquipSelect');
  const equipArrow = document.getElementById('frame24EquipArrow');
  if (equipSelect) equipSelect.classList.remove('visible');
  if (equipArrow) equipArrow.classList.remove('visible');
  
  // 重置 NPC 头像和底部箭头
  const npcHead = document.getElementById('frame24NpcHead');
  const bottomArrow = document.getElementById('frame24BottomArrow');
  if (npcHead) npcHead.classList.remove('visible');
  if (bottomArrow) bottomArrow.classList.remove('visible');
  
  // 重置漂浮物品
  const floatingItem = document.getElementById('frame24FloatingItem');
  if (floatingItem) floatingItem.classList.remove('visible');
  
  // 重置高亮箭头
  const highlightArrow = document.getElementById('frame24HighlightArrow');
  if (highlightArrow) highlightArrow.classList.remove('visible');
  
  // 只在 dialogue 或 teleport 或 itemSelect 或 danger 或 tutorial 或 equipSelect 类型时重置头像
  if (s.type === 'dialogue' || s.type === 'teleport' || s.type === 'itemSelect' || s.type === 'danger' || s.type === 'tutorial' || s.type === 'equipSelect') {
    frame24Avatar.classList.remove('visible');
  }

  // Handle different frame types
  if (s.type === 'dialogue') {
    // Show dialogue with NPC
    showFrame24Dialogue(s);
  } else if (s.type === 'prompt') {
    // Show prompt with avatar
    showFrame24Prompt(s);
  } else if (s.type === 'action') {
    // Show action buttons
    showFrame24Action(s);
  } else if (s.type === 'teleport') {
    // Show teleport notice
    showFrame24Teleport(s);
  } else if (s.type === 'itemBox') {
    // Show item box (with prompt and green checkmark)
    showFrame24ItemBox(s);
  } else if (s.type === 'itemSelect') {
    // Show item selection (yellow highlight)
    showFrame24ItemSelect(s);
  } else if (s.type === 'danger') {
    // Show danger scene
    showFrame24Danger(s);
  } else if (s.type === 'tutorial') {
    // Show tutorial modal
    showFrame24Tutorial(s);
  } else if (s.type === 'equipSelect') {
    // Show equipment selection
    showFrame24EquipSelect(s);
  }
}

/* Show dialogue in Frame 24 */
function showFrame24Dialogue(s) {
  // Hide prompt area, show dialogue area
  frame24Prompt.classList.add('hide-fast');
  frame24Prompt.classList.remove('visible');
  
  // Reset arrow visibility
  frame24Arrow.classList.remove('visible');
  
  // Reset flashlight and dialogue char
  const flashlightWrap = document.getElementById('frame24FlashlightWrap');
  const flashlightIcon = document.getElementById('frame24FlashlightIcon');
  const dialogueChar = document.getElementById('frame24DialogueChar');
  if (flashlightWrap) flashlightWrap.classList.remove('visible');
  if (flashlightIcon) flashlightIcon.classList.remove('visible');
  if (dialogueChar) dialogueChar.classList.remove('visible');
  
  // Show dialogue overlay
  const dialogueOverlay = document.querySelector('.frame24-dialogue-overlay');
  dialogueOverlay.classList.add('visible');
  
  // Handle dark overlay for dark scenes
  if (s.darkOverlay) {
    dialogueOverlay.classList.add('dark-scene');
    // 设置自定义透明度
    const overlayBg = dialogueOverlay.querySelector('.frame24-overlay-bg');
    if (overlayBg && s.darkOpacity) {
      overlayBg.style.background = 'rgba(0, 0, 0, ' + s.darkOpacity + ')';
    }
  } else {
    dialogueOverlay.classList.remove('dark-scene');
  }
  
  // Update speaker name
  const nameEl = document.querySelector('.frame24-speaker-name');
  nameEl.textContent = s.speaker;
  
  // Update arrow
  if (s.arrow) {
    frame24Arrow.src = s.arrow;
    frame24Arrow.style.display = '';
    setTimeout(() => frame24Arrow.classList.add('visible'), 600);
  }
  
  // Show big arrow (227x170) during dialogue
  if (s.bigArrow) {
    frame24BigArrow.src = s.bigArrow;
    if (s.bigArrowPos) {
      frame24BigArrow.style.left = 'calc(100vh * ' + s.bigArrowPos.left + '/750)';
      frame24BigArrow.style.top = 'calc(100vh * ' + s.bigArrowPos.top + '/750)';
    }
    frame24BigArrow.classList.add('visible');
  } else if (!s.darkOverlay) {
    // 只有非黑暗场景才显示默认大箭头
    frame24BigArrow.src = 'assets/CodeBuddyAssets/41_2938/5.png';
    frame24BigArrow.style.left = 'calc(100vh * 926/750)';
    frame24BigArrow.style.top = 'calc(100vh * 100/750)';
    frame24BigArrow.classList.add('visible');
  } else {
    frame24BigArrow.classList.remove('visible');
  }
  
  // Update NPC characters
  const npcMain = document.querySelector('.frame24-npc-main');
  const npcSecond = document.querySelector('.frame24-npc-second');
  
  // 处理 npcMain（支持自定义位置）
  if (s.npcMain) {
    npcMain.src = s.npcMain;
    if (s.npcMainPos) {
      npcMain.style.left = 'calc(100vh * ' + s.npcMainPos.left + '/750)';
      npcMain.style.top = 'calc(100vh * ' + s.npcMainPos.top + '/750)';
      npcMain.style.width = 'calc(100vh * ' + s.npcMainPos.width + '/750)';
      npcMain.style.height = 'calc(100vh * ' + s.npcMainPos.height + '/750)';
    }
    npcMain.classList.add('visible');
  } else if (s.npc) {
    npcMain.src = s.npc;
    npcMain.classList.add('visible');
  } else {
    npcMain.classList.remove('visible');
  }
  
  if (s.npc2) {
    npcSecond.src = s.npc2;
    if (s.npc2Pos) {
      npcSecond.style.left = 'calc(100vh * ' + s.npc2Pos.left + '/750)';
      npcSecond.style.top = 'calc(100vh * ' + s.npc2Pos.top + '/750)';
      npcSecond.style.width = 'calc(100vh * ' + s.npc2Pos.width + '/750)';
      npcSecond.style.height = 'calc(100vh * ' + s.npc2Pos.height + '/750)';
    }
    npcSecond.classList.add('visible');
  } else {
    npcSecond.classList.remove('visible');
  }
  
  // 处理手电筒效果
  if (s.flashlight && s.flashlightSvgs && flashlightWrap) {
    const beams = flashlightWrap.querySelectorAll('.frame24-flashlight-beam');
    s.flashlightSvgs.forEach((svg, i) => {
      if (beams[i]) {
        beams[i].src = svg;
      }
    });
    if (s.flashlightPos) {
      flashlightWrap.style.left = 'calc(100vh * ' + s.flashlightPos.left + '/750)';
      flashlightWrap.style.top = 'calc(100vh * ' + s.flashlightPos.top + '/750)';
      if (s.flashlightPos.rotate) {
        flashlightWrap.style.transform = 'rotate(' + s.flashlightPos.rotate + 'deg)';
        flashlightWrap.style.transformOrigin = 'top left';
      }
    }
    setTimeout(() => flashlightWrap.classList.add('visible'), 300);
  }
  
  // 处理手电筒图标
  if (s.flashlightIcon && flashlightIcon) {
    flashlightIcon.src = s.flashlightIcon;
    if (s.flashlightIconPos) {
      flashlightIcon.style.left = 'calc(100vh * ' + s.flashlightIconPos.left + '/750)';
      flashlightIcon.style.top = 'calc(100vh * ' + s.flashlightIconPos.top + '/750)';
    }
    setTimeout(() => flashlightIcon.classList.add('visible'), 400);
  }
  
  // 处理对话角色图片
  if (s.charImg && dialogueChar) {
    dialogueChar.src = s.charImg;
    if (s.charPos) {
      dialogueChar.style.left = 'calc(100vh * ' + s.charPos.left + '/750)';
      dialogueChar.style.top = 'calc(100vh * ' + s.charPos.top + '/750)';
      dialogueChar.style.width = 'calc(100vh * ' + s.charPos.width + '/750)';
      dialogueChar.style.height = 'calc(100vh * ' + s.charPos.height + '/750)';
    }
    setTimeout(() => dialogueChar.classList.add('visible'), 200);
  }
  
  // 处理胜利横幅
  const victoryBanner = document.getElementById('frame24VictoryBanner');
  if (s.victoryBanner && victoryBanner) {
    victoryBanner.src = s.victoryBanner;
    if (s.victoryPos) {
      victoryBanner.style.left = 'calc(100vh * ' + s.victoryPos.left + '/750)';
      victoryBanner.style.top = 'calc(100vh * ' + s.victoryPos.top + '/750)';
      victoryBanner.style.width = 'calc(100vh * ' + s.victoryPos.width + '/750)';
      victoryBanner.style.height = 'calc(100vh * ' + s.victoryPos.height + '/750)';
    }
    if (s.victoryNoAnim) {
      victoryBanner.classList.add('visible', 'no-anim');
    } else {
      victoryBanner.classList.remove('no-anim');
      setTimeout(() => victoryBanner.classList.add('visible'), 300);
    }
  }
  
  // 处理 NPC 头像 (圆形)
  if (s.npcHead) {
    const npcHead = document.getElementById('frame24NpcHead');
    if (npcHead) {
      npcHead.src = s.npcHead;
      if (s.npcHeadPos) {
        npcHead.style.left = 'calc(100vh * ' + s.npcHeadPos.left + '/750)';
        npcHead.style.top = 'calc(100vh * ' + s.npcHeadPos.top + '/750)';
        npcHead.style.width = 'calc(100vh * ' + s.npcHeadPos.width + '/750)';
        npcHead.style.height = 'calc(100vh * ' + s.npcHeadPos.height + '/750)';
      }
      setTimeout(() => npcHead.classList.add('visible'), 400);
    }
  }
  
  // 处理底部箭头
  if (s.bottomArrow) {
    const bottomArrow = document.getElementById('frame24BottomArrow');
    if (bottomArrow) {
      bottomArrow.src = s.bottomArrow;
      if (s.bottomArrowPos) {
        bottomArrow.style.left = 'calc(100vh * ' + s.bottomArrowPos.left + '/750)';
        bottomArrow.style.top = 'calc(100vh * ' + s.bottomArrowPos.top + '/750)';
        bottomArrow.style.width = 'calc(100vh * ' + s.bottomArrowPos.width + '/750)';
        bottomArrow.style.height = 'calc(100vh * ' + s.bottomArrowPos.height + '/750)';
      }
      if (s.noBottomArrowAnim) {
        bottomArrow.classList.add('no-anim');
      } else {
        bottomArrow.classList.remove('no-anim');
      }
      setTimeout(() => bottomArrow.classList.add('visible'), 500);
    }
  }
  
  // Start typing dialogue text
  startFrame24Typing(s.segments);
}

/* Show prompt in Frame 24 */
function showFrame24Prompt(s) {
  // Hide dialogue overlay
  const dialogueOverlay = document.querySelector('.frame24-dialogue-overlay');
  dialogueOverlay.classList.remove('visible');
  
  // Hide NPC characters
  const npcMain = document.querySelector('.frame24-npc-main');
  const npcSecond = document.querySelector('.frame24-npc-second');
  npcMain.classList.remove('visible');
  npcSecond.classList.remove('visible');
  
  // 获取提示框元素
  const promptBgEl = document.querySelector('.frame24-prompt-bg');
  const promptDeco1El = document.querySelector('.frame24-prompt-deco1');
  const promptDeco2El = document.querySelector('.frame24-prompt-deco2');
  const promptGlowEl = document.querySelector('.frame24-prompt-glow');
  
  // 更新提示框位置
  if (s.promptPos) {
    frame24Prompt.style.left = 'calc(100vh * ' + s.promptPos.left + '/750)';
    frame24Prompt.style.top = 'calc(100vh * ' + s.promptPos.top + '/750)';
  } else {
    // 默认位置 (Frame 23 的位置)
    frame24Prompt.style.left = 'calc(100vh * 30/750)';
    frame24Prompt.style.top = 'calc(100vh * 264/750)';
  }
  
  // 更新提示框背景
  if (s.promptBg) {
    promptBgEl.src = s.promptBg;
  } else {
    promptBgEl.src = 'assets/CodeBuddyAssets/41_2938/1.svg';
  }
  
  // 更新装饰（红色感叹号 -> 绿色打勾）
  if (s.promptDeco) {
    // 绿色打勾（单个装饰）
    promptDeco1El.src = s.promptDeco;
    if (s.promptDecoPos) {
      promptDeco1El.style.left = 'calc(100vh * ' + s.promptDecoPos.left + '/750)';
      promptDeco1El.style.top = 'calc(100vh * ' + s.promptDecoPos.top + '/750)';
    }
    // Frame 25 只有一个装饰（绿色打勾），隐藏第二个
    promptDeco2El.style.opacity = '0';
  } else if (s.redExclamation) {
    // 红色感叹号（双装饰）
    if (s.promptDeco1) {
      promptDeco1El.src = s.promptDeco1;
    } else {
      promptDeco1El.src = 'assets/CodeBuddyAssets/41_2938/2.svg';
    }
    if (s.promptDecoPos1) {
      promptDeco1El.style.left = 'calc(100vh * ' + s.promptDecoPos1.left + '/750)';
      promptDeco1El.style.top = 'calc(100vh * ' + s.promptDecoPos1.top + '/750)';
    } else {
      promptDeco1El.style.left = 'calc(100vh * 114/750)';
      promptDeco1El.style.top = 'calc(100vh * 16/750)';
    }
    if (s.promptDeco2) {
      promptDeco2El.src = s.promptDeco2;
    } else {
      promptDeco2El.src = 'assets/CodeBuddyAssets/41_2938/3.svg';
    }
    if (s.promptDecoPos2) {
      promptDeco2El.style.left = 'calc(100vh * ' + s.promptDecoPos2.left + '/750)';
      promptDeco2El.style.top = 'calc(100vh * ' + s.promptDecoPos2.top + '/750)';
    } else {
      promptDeco2El.style.left = 'calc(100vh * 124.15/750)';
      promptDeco2El.style.top = 'calc(100vh * 33.77/750)';
    }
    promptDeco2El.style.opacity = '1';
  } else {
    // 默认红色感叹号（41_2938）
    promptDeco1El.src = 'assets/CodeBuddyAssets/41_2938/2.svg';
    promptDeco1El.style.left = 'calc(100vh * 114/750)';
    promptDeco1El.style.top = 'calc(100vh * 16/750)';
    promptDeco2El.src = 'assets/CodeBuddyAssets/41_2938/3.svg';
    promptDeco2El.style.left = 'calc(100vh * 124.15/750)';
    promptDeco2El.style.top = 'calc(100vh * 33.77/750)';
    promptDeco2El.style.opacity = '1';
  }
  
  // 更新发光效果颜色（绿色）
  if (s.greenGlow && promptGlowEl) {
    promptGlowEl.style.background = '#00FF37';
  } else if (promptGlowEl) {
    promptGlowEl.style.background = '';  // 恢复默认
  }
  
  // Show prompt with avatar
  frame24Prompt.classList.remove('hide-fast');
  frame24Prompt.classList.add('visible');
  frame24Prompt.style.opacity = '1';
  frame24Prompt.style.transform = '';
  
  // Update avatar (无延迟，避免闪烁)
  if (s.avatar) {
    frame24Avatar.src = s.avatar;
    // 更新 avatar 位置（跟随 prompt 位置）
    if (s.promptPos) {
      frame24Avatar.style.left = 'calc(100vh * ' + (s.promptPos.left + 12) + '/750)';
      frame24Avatar.style.top = 'calc(100vh * ' + (s.promptPos.top + 12) + '/750)';
    } else {
      frame24Avatar.style.left = 'calc(100vh * 42/750)';
      frame24Avatar.style.top = 'calc(100vh * 272/750)';
    }
    frame24Avatar.classList.add('visible');
  }
  
  // Update big arrow (227x170 上下移动)
  if (s.arrow) {
    frame24BigArrow.src = s.arrow;
    // 设置箭头位置（如果有自定义位置）
    if (s.arrowPos) {
      frame24BigArrow.style.left = 'calc(100vh * ' + s.arrowPos.left + '/750)';
      frame24BigArrow.style.top = 'calc(100vh * ' + s.arrowPos.top + '/750)';
    } else {
      // 默认位置 (Frame 23 的位置)
      frame24BigArrow.style.left = 'calc(100vh * 926/750)';
      frame24BigArrow.style.top = 'calc(100vh * 100/750)';
    }
    setTimeout(() => frame24BigArrow.classList.add('visible'), 500);
  } else {
    frame24BigArrow.classList.remove('visible');
  }
  
  // Update prompt text
  const promptTextEl = document.querySelector('.frame24-prompt-text');
  if (promptTextEl) promptTextEl.textContent = s.promptText || '';
  
  // Show yellow zone if needed
  if (s.showYellow) {
    setTimeout(() => frame24YellowZone.classList.add('visible'), 500);
  }
  
  // 提示框打勾后自动消失
  if (s.autoHidePrompt) {
    setTimeout(() => {
      frame24Prompt.classList.add('hide-fast');
      frame24Prompt.classList.remove('visible');
      frame24Avatar.classList.remove('visible');
    }, 1500);
  }
  
  // 处理黑色遮罩
  if (s.darkOverlay) {
    dialogueOverlay.classList.add('visible');
    dialogueOverlay.classList.add('dark-scene');
    const overlayBg = dialogueOverlay.querySelector('.frame24-overlay-bg');
    if (overlayBg && s.darkOpacity) {
      overlayBg.style.background = 'rgba(0, 0, 0, ' + s.darkOpacity + ')';
    }
  }
  
  // 处理 NPC 显示（某些 prompt 需要显示 NPC）
  if (s.npcMain) {
    npcMain.src = s.npcMain;
    if (s.npcMainPos) {
      npcMain.style.left = 'calc(100vh * ' + s.npcMainPos.left + '/750)';
      npcMain.style.top = 'calc(100vh * ' + s.npcMainPos.top + '/750)';
      npcMain.style.width = 'calc(100vh * ' + s.npcMainPos.width + '/750)';
      npcMain.style.height = 'calc(100vh * ' + s.npcMainPos.height + '/750)';
    }
    npcMain.classList.add('visible');
  }
  
  // 处理武器选择高亮
  if (s.weaponSelect) {
    const weaponSelect = document.getElementById('frame24WeaponSelect');
    const weaponImg = document.getElementById('frame24WeaponImg');
    const weaponArrow = document.getElementById('frame24WeaponArrow');
    
    if (weaponSelect && s.weaponImg) {
      weaponImg.src = s.weaponImg;
      if (s.weaponPos) {
        weaponSelect.style.left = 'calc(100vh * ' + s.weaponPos.left + '/750)';
        weaponSelect.style.top = 'calc(100vh * ' + s.weaponPos.top + '/750)';
        weaponSelect.style.width = 'calc(100vh * ' + s.weaponPos.width + '/750)';
        weaponSelect.style.height = 'calc(100vh * ' + s.weaponPos.height + '/750)';
      }
      setTimeout(() => weaponSelect.classList.add('visible'), 400);
    }
    
    if (weaponArrow && s.weaponArrow) {
      weaponArrow.src = s.weaponArrow;
      if (s.weaponArrowPos) {
        weaponArrow.style.left = 'calc(100vh * ' + s.weaponArrowPos.left + '/750)';
        weaponArrow.style.top = 'calc(100vh * ' + s.weaponArrowPos.top + '/750)';
        weaponArrow.style.setProperty('--arrow-rotate', s.weaponArrowPos.rotate + 'deg');
        weaponArrow.style.transform = 'rotate(' + s.weaponArrowPos.rotate + 'deg)';
      }
      setTimeout(() => weaponArrow.classList.add('visible'), 500);
    }
  }
  
  // 处理攻击目标高亮
  if (s.attackTarget) {
    const attackTarget = document.getElementById('frame24AttackTarget');
    const attackImg = document.getElementById('frame24AttackImg');
    const attackArrowEl = document.getElementById('frame24AttackArrow');
    
    if (attackTarget && s.attackImg) {
      attackImg.src = s.attackImg;
      if (s.attackPos) {
        attackTarget.style.left = 'calc(100vh * ' + s.attackPos.left + '/750)';
        attackTarget.style.top = 'calc(100vh * ' + s.attackPos.top + '/750)';
        attackTarget.style.width = 'calc(100vh * ' + s.attackPos.width + '/750)';
        attackTarget.style.height = 'calc(100vh * ' + s.attackPos.height + '/750)';
      }
      setTimeout(() => attackTarget.classList.add('visible'), 400);
    }
    
    if (attackArrowEl && s.attackArrow) {
      attackArrowEl.src = s.attackArrow;
      if (s.attackArrowPos) {
        attackArrowEl.style.left = 'calc(100vh * ' + s.attackArrowPos.left + '/750)';
        attackArrowEl.style.top = 'calc(100vh * ' + s.attackArrowPos.top + '/750)';
        attackArrowEl.style.setProperty('--arrow-rotate', s.attackArrowPos.rotate + 'deg');
        attackArrowEl.style.transform = 'rotate(' + s.attackArrowPos.rotate + 'deg)';
      }
      setTimeout(() => attackArrowEl.classList.add('visible'), 500);
    }
  }
  
  // 处理胜利横幅
  if (s.victoryBanner) {
    const victoryBanner = document.getElementById('frame24VictoryBanner');
    if (victoryBanner) {
      victoryBanner.src = s.victoryBanner;
      if (s.victoryPos) {
        victoryBanner.style.left = 'calc(100vh * ' + s.victoryPos.left + '/750)';
        victoryBanner.style.top = 'calc(100vh * ' + s.victoryPos.top + '/750)';
        victoryBanner.style.width = 'calc(100vh * ' + s.victoryPos.width + '/750)';
        victoryBanner.style.height = 'calc(100vh * ' + s.victoryPos.height + '/750)';
      }
      if (s.victoryNoAnim) {
        victoryBanner.classList.add('visible', 'no-anim');
      } else {
        victoryBanner.classList.remove('no-anim');
        setTimeout(() => victoryBanner.classList.add('visible'), 300);
      }
    }
  }
  
  // 处理 NPC 头像 (圆形)
  if (s.npcHead) {
    const npcHead = document.getElementById('frame24NpcHead');
    if (npcHead) {
      npcHead.src = s.npcHead;
      if (s.npcHeadPos) {
        npcHead.style.left = 'calc(100vh * ' + s.npcHeadPos.left + '/750)';
        npcHead.style.top = 'calc(100vh * ' + s.npcHeadPos.top + '/750)';
        npcHead.style.width = 'calc(100vh * ' + s.npcHeadPos.width + '/750)';
        npcHead.style.height = 'calc(100vh * ' + s.npcHeadPos.height + '/750)';
      }
      setTimeout(() => npcHead.classList.add('visible'), 400);
    }
  }
  
  // 处理底部箭头（无动效，直接显示，层级在遮罩之下）
  if (s.bottomArrow) {
    const bottomArrow = document.getElementById('frame24BottomArrow');
    if (bottomArrow) {
      bottomArrow.src = s.bottomArrow;
      if (s.bottomArrowPos) {
        bottomArrow.style.left = 'calc(100vh * ' + s.bottomArrowPos.left + '/750)';
        bottomArrow.style.top = 'calc(100vh * ' + s.bottomArrowPos.top + '/750)';
        bottomArrow.style.width = 'calc(100vh * ' + s.bottomArrowPos.width + '/750)';
        bottomArrow.style.height = 'calc(100vh * ' + s.bottomArrowPos.height + '/750)';
      }
      bottomArrow.classList.add('visible');
    }
  }
  
  // 处理 promptDeco2（双装饰图标）
  if (s.promptDeco2 && s.promptDeco2Pos && promptDeco2El) {
    promptDeco2El.src = s.promptDeco2;
    promptDeco2El.style.left = 'calc(100vh * ' + s.promptDeco2Pos.left + '/750)';
    promptDeco2El.style.top = 'calc(100vh * ' + s.promptDeco2Pos.top + '/750)';
    promptDeco2El.style.opacity = '1';
  } else if (promptDeco2El) {
    promptDeco2El.style.opacity = '0';
  }
  
  // 处理漂浮物品
  if (s.floatingItem) {
    let floatingItem = document.getElementById('frame24FloatingItem');
    if (!floatingItem) {
      floatingItem = document.createElement('img');
      floatingItem.id = 'frame24FloatingItem';
      floatingItem.className = 'frame24-floating-item';
      frame24Ui.appendChild(floatingItem);
    }
    floatingItem.src = s.floatingItem;
    if (s.floatingItemPos) {
      floatingItem.style.left = 'calc(100vh * ' + s.floatingItemPos.left + '/750)';
      floatingItem.style.top = 'calc(100vh * ' + s.floatingItemPos.top + '/750)';
      floatingItem.style.width = 'calc(100vh * ' + s.floatingItemPos.width + '/750)';
      floatingItem.style.height = 'calc(100vh * ' + s.floatingItemPos.height + '/750)';
    }
    setTimeout(() => floatingItem.classList.add('visible'), 400);
  }
  
  // 处理高亮箭头（指向胜利横幅）
  if (s.highlightArrow) {
    let highlightArrow = document.getElementById('frame24HighlightArrow');
    if (!highlightArrow) {
      highlightArrow = document.createElement('img');
      highlightArrow.id = 'frame24HighlightArrow';
      highlightArrow.className = 'frame24-highlight-arrow';
      frame24Ui.appendChild(highlightArrow);
    }
    highlightArrow.src = s.highlightArrow;
    if (s.highlightArrowPos) {
      highlightArrow.style.left = 'calc(100vh * ' + s.highlightArrowPos.left + '/750)';
      highlightArrow.style.top = 'calc(100vh * ' + s.highlightArrowPos.top + '/750)';
      highlightArrow.style.width = 'calc(100vh * ' + s.highlightArrowPos.width + '/750)';
      highlightArrow.style.height = 'calc(100vh * ' + s.highlightArrowPos.height + '/750)';
    }
    setTimeout(() => highlightArrow.classList.add('visible'), 500);
  }
  
  // 处理胜利横幅高亮边框
  if (s.victoryHighlight) {
    const victoryBanner = document.getElementById('frame24VictoryBanner');
    if (victoryBanner) {
      victoryBanner.classList.add('highlight');
    }
  }
}

/* Show action buttons in Frame 24 */
function showFrame24Action(s) {
  // Hide dialogue overlay
  const dialogueOverlay = document.querySelector('.frame24-dialogue-overlay');
  dialogueOverlay.classList.remove('visible');
  
  // Hide NPC characters
  const npcMain = document.querySelector('.frame24-npc-main');
  const npcSecond = document.querySelector('.frame24-npc-second');
  npcMain.classList.remove('visible');
  npcSecond.classList.remove('visible');
  
  // 获取提示框元素
  const promptBgEl = document.querySelector('.frame24-prompt-bg');
  const promptDeco1El = document.querySelector('.frame24-prompt-deco1');
  const promptDeco2El = document.querySelector('.frame24-prompt-deco2');
  
  // 更新提示框位置
  if (s.promptPos) {
    frame24Prompt.style.left = 'calc(100vh * ' + s.promptPos.left + '/750)';
    frame24Prompt.style.top = 'calc(100vh * ' + s.promptPos.top + '/750)';
  }
  
  // 更新提示框背景
  if (s.promptBg) {
    promptBgEl.src = s.promptBg;
  }
  
  // 更新装饰（红色感叹号）
  if (s.redExclamation) {
    if (s.promptDeco1) {
      promptDeco1El.src = s.promptDeco1;
    }
    if (s.promptDecoPos1) {
      promptDeco1El.style.left = 'calc(100vh * ' + s.promptDecoPos1.left + '/750)';
      promptDeco1El.style.top = 'calc(100vh * ' + s.promptDecoPos1.top + '/750)';
    }
    if (s.promptDeco2) {
      promptDeco2El.src = s.promptDeco2;
    }
    if (s.promptDecoPos2) {
      promptDeco2El.style.left = 'calc(100vh * ' + s.promptDecoPos2.left + '/750)';
      promptDeco2El.style.top = 'calc(100vh * ' + s.promptDecoPos2.top + '/750)';
    }
    promptDeco2El.style.opacity = '1';
  }
  
  // Update prompt text
  const promptTextEl = document.querySelector('.frame24-prompt-text');
  if (promptTextEl) promptTextEl.textContent = s.promptText || '';
  
  // Show prompt (Frame 24 action 场景需要显示提示框)
  frame24Prompt.classList.remove('hide-fast');
  frame24Prompt.classList.add('visible');
  frame24Prompt.style.opacity = '1';
  
  // Hide big arrow
  frame24BigArrow.classList.remove('visible');
  
  // Update avatar (无延迟，避免闪烁)
  if (s.avatar) {
    frame24Avatar.src = s.avatar;
    // 更新 avatar 位置（跟随 prompt 位置）
    if (s.promptPos) {
      frame24Avatar.style.left = 'calc(100vh * ' + (s.promptPos.left + 12) + '/750)';
      frame24Avatar.style.top = 'calc(100vh * ' + (s.promptPos.top + 12) + '/750)';
    }
    frame24Avatar.classList.add('visible');
  }
  
  // Show yellow zone
  if (s.showYellow) {
    setTimeout(() => frame24YellowZone.classList.add('visible'), 500);
  }
  
  // Show action image
  if (s.showAction && s.action) {
    frame24ActionImg.src = s.action;
    if (s.actionPos) {
      frame24ActionWrap.style.left = 'calc(100vh * ' + s.actionPos.left + '/750)';
      frame24ActionWrap.style.top = 'calc(100vh * ' + s.actionPos.top + '/750)';
    }
    setTimeout(() => frame24ActionWrap.classList.add('visible'), 600);
  }
  
  // Show enter button
  if (s.showEnter && s.enter) {
    document.querySelector('.frame24-enter-btn img').src = s.enter;
    if (s.enterPos) {
      frame24EnterBtn.style.left = 'calc(100vh * ' + s.enterPos.left + '/750)';
      frame24EnterBtn.style.top = 'calc(100vh * ' + s.enterPos.top + '/750)';
    }
    setTimeout(() => frame24EnterBtn.classList.add('visible'), 700);
  }
}

/* Show teleport notice in Frame 24 */
function showFrame24Teleport(s) {
  // Hide all other elements
  const dialogueOverlay = document.querySelector('.frame24-dialogue-overlay');
  dialogueOverlay.classList.remove('visible');
  frame24Prompt.classList.add('hide-fast');
  frame24Prompt.classList.remove('visible');
  frame24Avatar.classList.remove('visible');
  
  // Hide NPC characters
  const npcMain = document.querySelector('.frame24-npc-main');
  const npcSecond = document.querySelector('.frame24-npc-second');
  npcMain.classList.remove('visible');
  npcSecond.classList.remove('visible');
  
  // Show teleport notice
  setTimeout(() => frame24Teleport.classList.add('visible'), 500);
}

/* Show item box in Frame 24 (with green checkmark prompt) */
function showFrame24ItemBox(s) {
  // Hide dialogue overlay
  const dialogueOverlay = document.querySelector('.frame24-dialogue-overlay');
  dialogueOverlay.classList.remove('visible');
  
  // Hide NPC characters
  const npcMain = document.querySelector('.frame24-npc-main');
  const npcSecond = document.querySelector('.frame24-npc-second');
  npcMain.classList.remove('visible');
  npcSecond.classList.remove('visible');
  
  // Hide big arrow
  frame24BigArrow.classList.remove('visible');
  
  // 获取提示框元素
  const promptBgEl = document.querySelector('.frame24-prompt-bg');
  const promptDeco1El = document.querySelector('.frame24-prompt-deco1');
  const promptDeco2El = document.querySelector('.frame24-prompt-deco2');
  const promptGlowEl = document.querySelector('.frame24-prompt-glow');
  
  // 更新提示框位置
  if (s.promptPos) {
    frame24Prompt.style.left = 'calc(100vh * ' + s.promptPos.left + '/750)';
    frame24Prompt.style.top = 'calc(100vh * ' + s.promptPos.top + '/750)';
  }
  
  // 更新提示框背景和装饰（绿色打勾）
  if (s.promptBg) {
    promptBgEl.src = s.promptBg;
  }
  if (s.promptDeco) {
    promptDeco1El.src = s.promptDeco;
    if (s.promptDecoPos) {
      promptDeco1El.style.left = 'calc(100vh * ' + s.promptDecoPos.left + '/750)';
      promptDeco1El.style.top = 'calc(100vh * ' + s.promptDecoPos.top + '/750)';
    }
    promptDeco2El.style.opacity = '0';
  }
  
  // 绿色发光效果
  if (s.greenGlow && promptGlowEl) {
    promptGlowEl.style.background = '#00FF37';
  }
  
  // Update prompt text
  const promptTextEl = document.querySelector('.frame24-prompt-text');
  if (promptTextEl) promptTextEl.textContent = s.promptText || '';
  
  // Show prompt
  frame24Prompt.classList.remove('hide-fast');
  frame24Prompt.classList.add('visible');
  frame24Prompt.style.opacity = '1';
  
  // Update avatar
  if (s.avatar) {
    frame24Avatar.src = s.avatar;
    if (s.promptPos) {
      frame24Avatar.style.left = 'calc(100vh * ' + (s.promptPos.left + 12) + '/750)';
      frame24Avatar.style.top = 'calc(100vh * ' + (s.promptPos.top + 12) + '/750)';
    }
    frame24Avatar.classList.add('visible');
  }
  
  // 提示框自动消失
  if (s.autoHidePrompt) {
    setTimeout(() => {
      frame24Prompt.classList.add('hide-fast');
      frame24Prompt.classList.remove('visible');
      frame24Avatar.classList.remove('visible');
    }, 1500);
  }
}

/* Show item selection in Frame 24 (yellow highlight) */
function showFrame24ItemSelect(s) {
  // Hide dialogue overlay
  const dialogueOverlay = document.querySelector('.frame24-dialogue-overlay');
  dialogueOverlay.classList.remove('visible');
  
  // Hide prompt
  frame24Prompt.classList.add('hide-fast');
  frame24Prompt.classList.remove('visible');
  frame24Avatar.classList.remove('visible');
  
  // Hide NPC characters
  const npcMain = document.querySelector('.frame24-npc-main');
  const npcSecond = document.querySelector('.frame24-npc-second');
  npcMain.classList.remove('visible');
  npcSecond.classList.remove('visible');
  
  // Hide big arrow
  frame24BigArrow.classList.remove('visible');
  
  // Show dark overlay
  const itemOverlay = document.getElementById('frame24ItemSelectOverlay');
  if (s.darkOverlay && itemOverlay) {
    itemOverlay.classList.add('visible');
  }
  
  // Show selected item with yellow highlight
  const itemWrap = document.getElementById('frame24ItemSelectWrap');
  const selectedItem = document.getElementById('frame24SelectedItem');
  if (s.selectedItem && itemWrap && selectedItem) {
    selectedItem.src = s.selectedItem;
    if (s.selectedItemPos) {
      itemWrap.style.left = 'calc(100vh * ' + s.selectedItemPos.left + '/750)';
      itemWrap.style.top = 'calc(100vh * ' + s.selectedItemPos.top + '/750)';
      itemWrap.style.width = 'calc(100vh * ' + s.selectedItemPos.width + '/750)';
      itemWrap.style.height = 'calc(100vh * ' + s.selectedItemPos.height + '/750)';
    }
    setTimeout(() => itemWrap.classList.add('visible'), 200);
  }
  
  // Show item preview
  const itemPreview = document.getElementById('frame24ItemPreview');
  if (s.itemPreview && itemPreview) {
    itemPreview.src = s.itemPreview;
    if (s.itemPreviewPos) {
      itemPreview.style.left = 'calc(100vh * ' + s.itemPreviewPos.left + '/750)';
      itemPreview.style.top = 'calc(100vh * ' + s.itemPreviewPos.top + '/750)';
      itemPreview.style.width = 'calc(100vh * ' + s.itemPreviewPos.width + '/750)';
      itemPreview.style.height = 'calc(100vh * ' + s.itemPreviewPos.height + '/750)';
    }
    setTimeout(() => itemPreview.classList.add('visible'), 400);
  }
}

/* Show danger scene in Frame 24 */
function showFrame24Danger(s) {
  // Hide dialogue overlay
  const dialogueOverlay = document.querySelector('.frame24-dialogue-overlay');
  dialogueOverlay.classList.remove('visible');
  
  // Hide prompt
  frame24Prompt.classList.add('hide-fast');
  frame24Prompt.classList.remove('visible');
  frame24Avatar.classList.remove('visible');
  
  // Hide big arrow
  frame24BigArrow.classList.remove('visible');
  
  // Show NPC (enemy)
  const npcMain = document.querySelector('.frame24-npc-main');
  const npcSecond = document.querySelector('.frame24-npc-second');
  npcSecond.classList.remove('visible');
  
  if (s.npcMain) {
    npcMain.src = s.npcMain;
    if (s.npcMainPos) {
      npcMain.style.left = 'calc(100vh * ' + s.npcMainPos.left + '/750)';
      npcMain.style.top = 'calc(100vh * ' + s.npcMainPos.top + '/750)';
      npcMain.style.width = 'calc(100vh * ' + s.npcMainPos.width + '/750)';
      npcMain.style.height = 'calc(100vh * ' + s.npcMainPos.height + '/750)';
    }
    npcMain.classList.add('visible');
  } else {
    npcMain.classList.remove('visible');
  }
  
  // Show danger glow
  const dangerGlow = document.getElementById('frame24DangerGlow');
  if (s.dangerGlow && dangerGlow) {
    if (s.dangerGlowPos) {
      dangerGlow.style.left = 'calc(100vh * ' + s.dangerGlowPos.left + '/750)';
      dangerGlow.style.top = 'calc(100vh * ' + s.dangerGlowPos.top + '/750)';
      dangerGlow.style.width = 'calc(100vh * ' + s.dangerGlowPos.size + '/750)';
      dangerGlow.style.height = 'calc(100vh * ' + s.dangerGlowPos.size + '/750)';
      if (s.dangerGlowPos.rotate) {
        dangerGlow.style.transform = 'rotate(' + s.dangerGlowPos.rotate + 'deg)';
        dangerGlow.style.transformOrigin = 'top left';
      }
    }
    setTimeout(() => dangerGlow.classList.add('visible'), 200);
  }
}

/* Show tutorial modal in Frame 24 */
function showFrame24Tutorial(s) {
  // Hide dialogue overlay
  const dialogueOverlay = document.querySelector('.frame24-dialogue-overlay');
  dialogueOverlay.classList.remove('visible');
  
  // Hide prompt
  frame24Prompt.classList.add('hide-fast');
  frame24Prompt.classList.remove('visible');
  frame24Avatar.classList.remove('visible');
  
  // Hide big arrow
  frame24BigArrow.classList.remove('visible');
  
  // Show NPC
  const npcMain = document.querySelector('.frame24-npc-main');
  const npcSecond = document.querySelector('.frame24-npc-second');
  npcSecond.classList.remove('visible');
  
  if (s.npcMain) {
    npcMain.src = s.npcMain;
    if (s.npcMainPos) {
      npcMain.style.left = 'calc(100vh * ' + s.npcMainPos.left + '/750)';
      npcMain.style.top = 'calc(100vh * ' + s.npcMainPos.top + '/750)';
      npcMain.style.width = 'calc(100vh * ' + s.npcMainPos.width + '/750)';
      npcMain.style.height = 'calc(100vh * ' + s.npcMainPos.height + '/750)';
    }
    npcMain.classList.add('visible');
  } else {
    npcMain.classList.remove('visible');
  }
  
  // Show tutorial modal
  const tutorialModal = document.getElementById('frame24TutorialModal');
  const tutorialImg = document.getElementById('frame24TutorialImg');
  const tutorialTitle = document.getElementById('frame24TutorialTitle');
  const tutorialText = document.getElementById('frame24TutorialText');
  const tutorialHint = document.getElementById('frame24TutorialHint');
  
  if (tutorialModal) {
    if (s.tutorialImg) tutorialImg.src = s.tutorialImg;
    if (s.tutorialTitle) tutorialTitle.textContent = s.tutorialTitle;
    if (s.tutorialText) tutorialText.textContent = s.tutorialText;
    
    // 处理倒计时逻辑
    if (s.autoClose) {
      const countdownSeconds = Math.floor(s.autoClose / 1000);
      let remaining = countdownSeconds;
      
      // 设置初始倒计时文本
      tutorialHint.textContent = remaining + 's后可关闭页面';
      
      // 锁定点击
      frame24CountdownLocked = true;
      
      // 清除之前的定时器
      if (frame24CountdownTimer) {
        clearInterval(frame24CountdownTimer);
        frame24CountdownTimer = null;
      }
      
      // 开始倒计时
      frame24CountdownTimer = setInterval(() => {
        remaining--;
        if (remaining > 0) {
          tutorialHint.textContent = remaining + 's后可关闭页面';
        } else {
          // 倒计时结束
          clearInterval(frame24CountdownTimer);
          frame24CountdownTimer = null;
          frame24CountdownLocked = false;
          
          // 自动切换到下一页
          tutorialModal.classList.remove('visible');
          frame24Step++;
          applyFrame24Step(frame24Step);
        }
      }, 1000);
    } else if (s.tutorialHint) {
      tutorialHint.textContent = s.tutorialHint;
    }
    
    // 如果设置了 noTransition，直接显示，否则延迟显示
    if (s.noTransition) {
      tutorialModal.classList.add('visible');
    } else {
      setTimeout(() => tutorialModal.classList.add('visible'), 200);
    }
  }
}

/* Show equipment selection in Frame 24 */
function showFrame24EquipSelect(s) {
  // Hide dialogue overlay
  const dialogueOverlay = document.querySelector('.frame24-dialogue-overlay');
  dialogueOverlay.classList.remove('visible');
  
  // Hide prompt
  frame24Prompt.classList.add('hide-fast');
  frame24Prompt.classList.remove('visible');
  frame24Avatar.classList.remove('visible');
  
  // Hide NPC and big arrow
  const npcMain = document.querySelector('.frame24-npc-main');
  const npcSecond = document.querySelector('.frame24-npc-second');
  npcMain.classList.remove('visible');
  npcSecond.classList.remove('visible');
  frame24BigArrow.classList.remove('visible');
  
  // Show dark overlay if needed
  if (s.darkOverlay) {
    dialogueOverlay.classList.add('visible');
    dialogueOverlay.classList.add('dark-scene');
    const overlayBg = dialogueOverlay.querySelector('.frame24-overlay-bg');
    if (overlayBg && s.darkOpacity) {
      overlayBg.style.background = 'rgba(0, 0, 0, ' + s.darkOpacity + ')';
    }
  }
  
  // Show victory banner if present
  const victoryBanner = document.getElementById('frame24VictoryBanner');
  if (s.victoryBanner && victoryBanner) {
    victoryBanner.src = s.victoryBanner;
    if (s.victoryPos) {
      victoryBanner.style.left = 'calc(100vh * ' + s.victoryPos.left + '/750)';
      victoryBanner.style.top = 'calc(100vh * ' + s.victoryPos.top + '/750)';
      victoryBanner.style.width = 'calc(100vh * ' + s.victoryPos.width + '/750)';
      victoryBanner.style.height = 'calc(100vh * ' + s.victoryPos.height + '/750)';
    }
    if (s.victoryNoAnim) {
      victoryBanner.classList.add('visible', 'no-anim');
    } else {
      victoryBanner.classList.remove('no-anim');
      setTimeout(() => victoryBanner.classList.add('visible'), 200);
    }
  }
  
  // Show equipment selection
  const equipSelect = document.getElementById('frame24EquipSelect');
  const equipImg = document.getElementById('frame24EquipImg');
  const equipArrow = document.getElementById('frame24EquipArrow');
  
  if (equipSelect && s.equipImg) {
    equipImg.src = s.equipImg;
    if (s.equipPos) {
      equipSelect.style.left = 'calc(100vh * ' + s.equipPos.left + '/750)';
      equipSelect.style.top = 'calc(100vh * ' + s.equipPos.top + '/750)';
      equipSelect.style.width = 'calc(100vh * ' + s.equipPos.width + '/750)';
      equipSelect.style.height = 'calc(100vh * ' + s.equipPos.height + '/750)';
    }
    setTimeout(() => equipSelect.classList.add('visible'), 300);
  }
  
  if (equipArrow && s.equipArrow) {
    equipArrow.src = s.equipArrow;
    if (s.equipArrowPos) {
      equipArrow.style.left = 'calc(100vh * ' + s.equipArrowPos.left + '/750)';
      equipArrow.style.top = 'calc(100vh * ' + s.equipArrowPos.top + '/750)';
      equipArrow.style.setProperty('--arrow-rotate', s.equipArrowPos.rotate + 'deg');
      equipArrow.style.transform = 'rotate(' + s.equipArrowPos.rotate + 'deg)';
    }
    setTimeout(() => equipArrow.classList.add('visible'), 400);
  }
}

/* Frame 24 typing effect */
let frame24Chars = [], frame24CharPos = 0, frame24TypingTimer = null, frame24IsTyping = false;

function startFrame24Typing(segments) {
  frame24Chars = [];
  segments.forEach(seg => {
    for (const ch of seg.text) frame24Chars.push({char: ch, color: seg.color});
  });
  
  frame24CharPos = 0;
  frame24IsTyping = true;
  
  const textEl = document.querySelector('.frame24-dialogue-text');
  textEl.innerHTML = '';
  
  const cursorEl = document.querySelector('.frame24-typing-cursor');
  cursorEl.classList.remove('hidden');
  
  const arrowEl = document.querySelector('.frame24-dialogue-arrow');
  arrowEl.classList.remove('visible');
  
  typeFrame24Next();
}

function typeFrame24Next() {
  if (frame24CharPos >= frame24Chars.length) {
    finishFrame24Typing();
    return;
  }
  
  const fc = frame24Chars[frame24CharPos];
  const textEl = document.querySelector('.frame24-dialogue-text');
  
  if (fc.char === '\n') {
    textEl.innerHTML += '<br>';
  } else {
    const cssClass = fc.color === 'highlight' ? 'f24-text-highlight' : 'f24-text-white';
    const lastChild = textEl.lastElementChild;
    if (lastChild && lastChild.classList.contains(cssClass)) {
      lastChild.textContent += fc.char;
    } else {
      const span = document.createElement('span');
      span.className = cssClass;
      span.textContent = fc.char;
      textEl.appendChild(span);
    }
  }
  
  frame24CharPos++;
  frame24TypingTimer = setTimeout(typeFrame24Next, 50 + Math.random() * 25);
}

function renderFrame24FullText() {
  const textEl = document.querySelector('.frame24-dialogue-text');
  textEl.innerHTML = '';
  let currentColor = null, currentSpan = null;
  
  frame24Chars.forEach(fc => {
    if (fc.char === '\n') {
      textEl.appendChild(document.createElement('br'));
      currentSpan = null;
      currentColor = null;
      return;
    }
    if (fc.color !== currentColor) {
      currentColor = fc.color;
      currentSpan = document.createElement('span');
      currentSpan.className = fc.color === 'highlight' ? 'f24-text-highlight' : 'f24-text-white';
      textEl.appendChild(currentSpan);
    }
    currentSpan.textContent += fc.char;
  });
}

function finishFrame24Typing() {
  frame24IsTyping = false;
  
  const cursorEl = document.querySelector('.frame24-typing-cursor');
  cursorEl.classList.add('hidden');
  
  const arrowEl = document.querySelector('.frame24-dialogue-arrow');
  setTimeout(() => arrowEl.classList.add('visible'), 200);
}

function handleFrame24Click(e) {
  if (frame24Transitioning) return;
  if (frame24CountdownLocked) return;  // 倒计时期间禁止点击

  const clickX = e ? (e.clientX || (e.changedTouches && e.changedTouches[0].clientX) || 0) : 0;
  const clickY = e ? (e.clientY || (e.changedTouches && e.changedTouches[0].clientY) || 0) : 0;

  // If typing, complete text immediately
  if (frame24IsTyping) {
    clearTimeout(frame24TypingTimer);
    renderFrame24FullText();
    finishFrame24Typing();
    return;
  }

  // Check if click hit the yellow zone
  const yzRect = frame24YellowZone.getBoundingClientRect();
  if (frame24YellowZone.classList.contains('visible') &&
      clickX >= yzRect.left && clickX <= yzRect.right &&
      clickY >= yzRect.top && clickY <= yzRect.bottom) {
    triggerYellowHighlight(clickX - yzRect.left, clickY - yzRect.top);
  }

  // Check if click hit the action image
  const aiRect = frame24ActionWrap.getBoundingClientRect();
  if (frame24ActionWrap.classList.contains('visible') &&
      clickX >= aiRect.left && clickX <= aiRect.right &&
      clickY >= aiRect.top && clickY <= aiRect.bottom) {
    triggerActionImgEffect();
    return;
  }

  // Check if click hit the enter button
  const ebRect = frame24EnterBtn.getBoundingClientRect();
  if (frame24EnterBtn.classList.contains('visible') &&
      clickX >= ebRect.left && clickX <= ebRect.right &&
      clickY >= ebRect.top && clickY <= ebRect.bottom) {
    triggerActionImgEffect();
    setTimeout(() => {
      frame24Step++;
      applyFrame24Step(frame24Step);
    }, 600);
    return;
  }

  // General click — advance to next step
  frame24Step++;
  applyFrame24Step(frame24Step);
}

/* Yellow zone click highlight effect */
function triggerYellowHighlight(localX, localY) {
  frame24YellowZone.classList.remove('click-flash');
  void frame24YellowZone.offsetWidth;
  frame24YellowZone.classList.add('click-flash');

  // Create particle burst
  const numParticles = 8;
  for (let i = 0; i < numParticles; i++) {
    const p = document.createElement('div');
    p.className = 'yellow-click-particle';
    const angle = (Math.PI * 2 / numParticles) * i + (Math.random() * 0.4 - 0.2);
    const dist = 30 + Math.random() * 25;
    const endX = Math.cos(angle) * dist;
    const endY = Math.sin(angle) * dist;
    p.style.left = localX + 'px';
    p.style.top = localY + 'px';
    p.style.setProperty('--burst-end', `translate(${endX}px, ${endY}px)`);
    frame24YellowZone.appendChild(p);
    requestAnimationFrame(() => p.classList.add('burst'));
    setTimeout(() => p.remove(), 750);
  }

  setTimeout(() => frame24YellowZone.classList.remove('click-flash'), 550);
}

/* 181x154 Action image click dynamic effect */
function triggerActionImgEffect() {
  // Bounce animation
  frame24ActionImg.classList.remove('click-bounce');
  void frame24ActionImg.offsetWidth;
  frame24ActionImg.classList.add('click-bounce');

  // Ripple effect
  const ripple = frame24ActionWrap.querySelector('.frame24-action-ripple');
  ripple.classList.remove('active');
  void ripple.offsetWidth;
  ripple.classList.add('active');

  // Shine sweep
  frame24ActionWrap.classList.remove('click-shine');
  void frame24ActionWrap.offsetWidth;
  frame24ActionWrap.classList.add('click-shine');

  setTimeout(() => {
    frame24ActionImg.classList.remove('click-bounce');
    ripple.classList.remove('active');
    frame24ActionWrap.classList.remove('click-shine');
  }, 800);
}

/* ============ Debug Panel ============ */
(function initDebugPanel() {
  const debugPanel = document.getElementById('debugPanel');
  const debugToggle = document.getElementById('debugToggle');
  const debugContent = document.getElementById('debugContent');
  const debugFrameInput = document.getElementById('debugFrameInput');
  const debugGoBtn = document.getElementById('debugGoBtn');
  const debugPrevBtn = document.getElementById('debugPrevBtn');
  const debugNextBtn = document.getElementById('debugNextBtn');
  const debugFirst = document.getElementById('debugFirst');
  const debugLast = document.getElementById('debugLast');
  const debugCurrentFrame = document.getElementById('debugCurrentFrame');
  const debugTotalFrames = document.getElementById('debugTotalFrames');
  const debugInfo = document.getElementById('debugInfo');
  
  if (!debugPanel) return;
  
  // 常量：引导场景固定 3 步
  const GUIDE_FRAMES = 3;
  
  // Toggle panel
  debugToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    debugContent.classList.toggle('visible');
    updateDebugInfo();
  });
  
  // Prevent clicks inside panel from triggering scene clicks
  debugContent.addEventListener('click', (e) => e.stopPropagation());
  debugContent.addEventListener('touchend', (e) => e.stopPropagation());
  
  // Calculate total frames
  function getTotalFrames() {
    // 对话场景帧数 + 引导场景帧数(固定3步) + Frame24场景帧数
    const dialogueFrames = typeof dialogues !== 'undefined' ? dialogues.length : 0;
    const frame24Frames = typeof frame24Dialogues !== 'undefined' ? frame24Dialogues.length : 0;
    return dialogueFrames + GUIDE_FRAMES + frame24Frames;
  }
  
  // Get current global frame number
  function getCurrentGlobalFrame() {
    const dialogueFrames = typeof dialogues !== 'undefined' ? dialogues.length : 0;
    
    // 根据当前显示的场景判断
    const sceneEl = document.getElementById('scene');
    const guideSceneEl = document.getElementById('guideScene');
    const frame24SceneEl = document.getElementById('frame24Scene');
    
    if (sceneEl && sceneEl.style.display !== 'none' && !guideSceneEl.classList.contains('active') && !frame24SceneEl.classList.contains('active')) {
      // 对话场景
      return typeof currentIndex !== 'undefined' ? currentIndex + 1 : 1;
    } else if (guideSceneEl && guideSceneEl.classList.contains('active')) {
      // 引导场景
      const gStep = typeof guideStep !== 'undefined' ? guideStep : 0;
      return dialogueFrames + gStep + 1;
    } else if (frame24SceneEl && frame24SceneEl.classList.contains('active')) {
      // Frame24 场景
      const f24Step = typeof frame24Step !== 'undefined' ? frame24Step : 0;
      return dialogueFrames + GUIDE_FRAMES + f24Step + 1;
    }
    return 1;
  }
  
  // Jump to specific global frame
  function jumpToFrame(targetFrame) {
    const dialogueFrames = typeof dialogues !== 'undefined' ? dialogues.length : 0;
    const frame24Frames = typeof frame24Dialogues !== 'undefined' ? frame24Dialogues.length : 0;
    const total = dialogueFrames + GUIDE_FRAMES + frame24Frames;
    
    if (targetFrame < 1 || targetFrame > total) {
      debugInfo.textContent = '❌ 帧号超出范围 (1-' + total + ')';
      return;
    }
    
    const sceneEl = document.getElementById('scene');
    const guideSceneEl = document.getElementById('guideScene');
    const frame24SceneEl = document.getElementById('frame24Scene');
    
    // 重置所有场景和状态变量
    function resetAllScenes() {
      // 重置 DOM 状态
      sceneEl.style.display = 'none';
      guideSceneEl.classList.remove('active');
      guideSceneEl.style.opacity = '';
      guideSceneEl.style.visibility = '';
      guideSceneEl.style.pointerEvents = '';
      frame24SceneEl.classList.remove('active');
      
      // 重置全局状态变量
      guideActive = false;
      guideCompleting = false;
      frame24Active = false;
      frame24Transitioning = false;
      finished = false;
    }
    
    if (targetFrame <= dialogueFrames) {
      // 跳转到对话场景 (Frame 1-8)
      resetAllScenes();
      sceneEl.style.display = 'block';
      started = true;  // 确保 started 为 true，这样点击才能继续
      currentIndex = targetFrame - 1;
      if (typeof showDialogue === 'function') showDialogue(currentIndex);
      debugInfo.textContent = '✅ 对话帧 ' + targetFrame + ' (Frame ' + targetFrame + ')';
    } else if (targetFrame <= dialogueFrames + GUIDE_FRAMES) {
      // 跳转到引导场景 (Frame 9-11)
      resetAllScenes();
      started = true;
      guideSceneEl.classList.add('active');
      guideSceneEl.style.opacity = '1';
      guideSceneEl.style.visibility = 'visible';
      guideSceneEl.style.pointerEvents = 'auto';
      guideStep = targetFrame - dialogueFrames - 1;
      guideActive = true;
      guideCompleting = false;
      // 引导场景是手动控制的，需要手动设置状态
      debugInfo.textContent = '⚠️ 引导帧 ' + (guideStep + 1) + ' (全局 ' + targetFrame + ') - 请点击屏幕继续';
    } else {
      // 跳转到 Frame24 场景 (Frame 12+)
      resetAllScenes();
      started = true;
      frame24SceneEl.classList.add('active');
      frame24Active = true;
      frame24Transitioning = false;
      frame24Step = targetFrame - dialogueFrames - GUIDE_FRAMES - 1;
      if (typeof applyFrame24Step === 'function') applyFrame24Step(frame24Step);
      const realFrame = 19 + frame24Step; // Frame24从第19帧开始
      debugInfo.textContent = '✅ Frame ' + realFrame + ' (全局 ' + targetFrame + ')';
    }
    
    updateDebugInfo();
  }
  
  // Update debug info display
  function updateDebugInfo() {
    const total = getTotalFrames();
    const current = getCurrentGlobalFrame();
    debugTotalFrames.textContent = total;
    debugCurrentFrame.textContent = current;
    debugFrameInput.max = total;
    debugFrameInput.placeholder = '1-' + total;
  }
  
  // Event listeners
  debugGoBtn.addEventListener('click', () => {
    const val = parseInt(debugFrameInput.value, 10);
    if (!isNaN(val)) jumpToFrame(val);
  });
  
  debugFrameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const val = parseInt(debugFrameInput.value, 10);
      if (!isNaN(val)) jumpToFrame(val);
    }
  });
  
  debugPrevBtn.addEventListener('click', () => {
    const current = getCurrentGlobalFrame();
    if (current > 1) jumpToFrame(current - 1);
  });
  
  debugNextBtn.addEventListener('click', () => {
    const current = getCurrentGlobalFrame();
    const total = getTotalFrames();
    if (current < total) jumpToFrame(current + 1);
  });
  
  debugFirst.addEventListener('click', () => jumpToFrame(1));
  debugLast.addEventListener('click', () => jumpToFrame(getTotalFrames()));
  
  // Initial update
  setTimeout(updateDebugInfo, 500);
  
  // Keyboard shortcuts (press 'D' to toggle debug panel)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'd' || e.key === 'D') {
      if (document.activeElement !== debugFrameInput) {
        debugContent.classList.toggle('visible');
        updateDebugInfo();
      }
    }
    // Arrow keys for navigation when panel is open
    if (debugContent.classList.contains('visible')) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        debugPrevBtn.click();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        debugNextBtn.click();
      }
    }
  });
})();
