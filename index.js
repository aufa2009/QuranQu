// Splash screen hide
setTimeout(() => {
  const splash = document.getElementById('splashScreen');
  if (splash) {
    splash.classList.add('hide');
    setTimeout(() => { splash.style.display = 'none'; }, 500);
  }
}, 1200);

// Dark Mode
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  
  // Kirim pesan ke iframe untuk update theme
  const iframe = document.getElementById('contentFrame');
  if (iframe && iframe.contentWindow) {
    iframe.contentWindow.postMessage({ type: 'themeChange', isDark: isDark }, '*');
  }
});

// Tab Navigation - Update active class
const qiblaTab = document.getElementById('qiblaTab');
const quranTab = document.getElementById('quranTab');
const contentFrame = document.getElementById('contentFrame');

function setActiveTab(activeTabId) {
  if (activeTabId === 'qibla') {
    qiblaTab.classList.add('active');
    quranTab.classList.remove('active');
  } else {
    quranTab.classList.add('active');
    qiblaTab.classList.remove('active');
  }
}

// Update active tab based on current iframe src
function updateActiveTab() {
  const src = contentFrame.src;
  if (src.includes('qiblat.html')) {
    setActiveTab('qibla');
  } else if (src.includes('quran.html')) {
    setActiveTab('quran');
  }
}

// Handle tab clicks
qiblaTab.addEventListener('click', (e) => {
  e.preventDefault();
  contentFrame.src = 'qiblat.html';
  setActiveTab('qibla');
});

quranTab.addEventListener('click', (e) => {
  e.preventDefault();
  contentFrame.src = 'quran.html';
  setActiveTab('quran');
});

// Update time
function updateTime() {
  const now = new Date();
  const timeSpan = document.getElementById('currentTime');
  if (timeSpan) {
    timeSpan.innerText = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
  }
}
updateTime();
setInterval(updateTime, 60000);

// Listen for iframe load to update active tab
contentFrame.addEventListener('load', updateActiveTab);