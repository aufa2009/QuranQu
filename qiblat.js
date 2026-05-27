// Ka'bah Coordinates
const KAABAH_LAT = 21.4225;
const KAABAH_LON = 39.8262;

let userLat = null, userLon = null, qiblaBearing = null, currentHeading = 0;
let lastVibrateTime = 0, locationWatchId = null, compassActive = false, animationFrameId = null;

// DOM Elements
const needleContainer = document.getElementById('needleContainer');
const qiblaPointer = document.getElementById('qiblaPointer');
const locationText = document.getElementById('locationText');
const qiblaDegreeSpan = document.getElementById('qiblaDegree');
const headingDegreeSpan = document.getElementById('headingDegree');
const accuracyText = document.getElementById('accuracyText');
const statusBadge = document.getElementById('statusBadge');
const gpsLed = document.getElementById('gpsLed');
const compassLed = document.getElementById('compassLed');
const qiblaLed = document.getElementById('qiblaLed');
const gpsStatus = document.getElementById('gpsStatus');
const compassStatus = document.getElementById('compassStatus');
const qiblaLockStatus = document.getElementById('qiblaLockStatus');

function calculateQiblaBearing(lat, lon) {
  const phi1 = lat * Math.PI / 180;
  const lambda1 = lon * Math.PI / 180;
  const phi2 = KAABAH_LAT * Math.PI / 180;
  const lambda2 = KAABAH_LON * Math.PI / 180;
  const dLon = lambda2 - lambda1;
  const y = Math.sin(dLon) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLon);
  let bearing = Math.atan2(y, x) * 180 / Math.PI;
  return (bearing + 360) % 360;
}

// Animation variables
let targetNeedleRot = 0, targetQiblaRot = 0, currentNeedleRot = 0, currentQiblaRot = 0;

function animate() {
  currentNeedleRot += (targetNeedleRot - currentNeedleRot) * 0.3;
  currentQiblaRot += (targetQiblaRot - currentQiblaRot) * 0.3;
  if (needleContainer) needleContainer.style.transform = `rotate(${currentNeedleRot}deg)`;
  if (qiblaPointer) qiblaPointer.style.transform = `rotate(${currentQiblaRot}deg)`;
  animationFrameId = requestAnimationFrame(animate);
}
animate();

function updateDirections() {
  if (qiblaBearing !== null && currentHeading !== null) {
    targetNeedleRot = -currentHeading;
    const qiblaRelative = (qiblaBearing - currentHeading + 360) % 360;
    targetQiblaRot = qiblaRelative;
    if (headingDegreeSpan) headingDegreeSpan.innerText = Math.round(currentHeading) + '°';
    if (qiblaDegreeSpan) qiblaDegreeSpan.innerText = Math.round(qiblaBearing) + '°';
    
    const diff = Math.abs(qiblaRelative);
    const isFacing = diff <= 5 || diff >= 355;
    
    if (statusBadge) {
      if (isFacing) {
        statusBadge.innerHTML = '<i class="fas fa-check-circle"></i><span>Menghadap Kiblat ✓</span>';
        statusBadge.classList.add('on-target');
        if (qiblaPointer) qiblaPointer.style.filter = 'drop-shadow(0 0 15px var(--accent-glow))';
        if (qiblaLockStatus) qiblaLockStatus.innerHTML = 'LOCKED ✓';
        if (qiblaLed) qiblaLed.classList.add('active');
        if (navigator.vibrate && (Date.now() - lastVibrateTime > 2000)) {
          navigator.vibrate(100);
          lastVibrateTime = Date.now();
        }
      } else {
        statusBadge.innerHTML = '<i class="fas fa-compass"></i><span>Belum Tepat</span>';
        statusBadge.classList.remove('on-target');
        if (qiblaPointer) qiblaPointer.style.filter = '';
        if (qiblaLockStatus) qiblaLockStatus.innerHTML = '--';
        if (qiblaLed) qiblaLed.classList.remove('active');
      }
    }
  }
}

function handleOrientation(e) {
  let heading = e.webkitCompassHeading || e.alpha;
  if (heading !== undefined && heading !== null) {
    currentHeading = heading;
    updateDirections();
    if (compassLed) compassLed.classList.add('active');
    if (compassStatus) compassStatus.innerHTML = 'Aktif';
    if (e.webkitCompassAccuracy) {
      const acc = e.webkitCompassAccuracy;
      if (accuracyText) accuracyText.innerText = acc < 10 ? 'Tinggi ✓' : (acc < 30 ? 'Sedang' : 'Rendah (kalibrasi)');
    } else if (accuracyText) accuracyText.innerText = 'Normal';
  }
}

function startCompass() {
  if (window.DeviceOrientationEvent) {
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission().then(response => {
        if (response === 'granted') window.addEventListener('deviceorientation', handleOrientation);
      });
    } else {
      window.addEventListener('deviceorientation', handleOrientation);
    }
  }
}

function requestLocation() {
  if (!navigator.geolocation) return;
  if (locationText) locationText.innerText = 'Mendapatkan lokasi...';
  if (gpsStatus) gpsStatus.innerHTML = 'Mencari...';
  
  if (locationWatchId) navigator.geolocation.clearWatch(locationWatchId);
  
  locationWatchId = navigator.geolocation.watchPosition(
    (p) => {
      userLat = p.coords.latitude;
      userLon = p.coords.longitude;
      qiblaBearing = calculateQiblaBearing(userLat, userLon);
      if (locationText) locationText.innerText = `${userLat.toFixed(3)}°, ${userLon.toFixed(3)}°`;
      if (qiblaDegreeSpan) qiblaDegreeSpan.innerText = Math.round(qiblaBearing) + '°';
      if (gpsLed) gpsLed.classList.add('active');
      if (gpsStatus) gpsStatus.innerHTML = 'Terhubung';
      if (accuracyText) accuracyText.innerText = p.coords.accuracy < 20 ? 'Akurat (GPS)' : (p.coords.accuracy < 100 ? 'Cukup Akurat' : 'Perkiraan');
      updateDirections();
      if (!compassActive) { startCompass(); compassActive = true; }
    },
    (e) => { console.error(e); },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
  );
}

// Start location
requestLocation();

// Cleanup
window.addEventListener('beforeunload', () => {
  if (locationWatchId) navigator.geolocation.clearWatch(locationWatchId);
  if (animationFrameId) cancelAnimationFrame(animationFrameId);
});

// Listen for theme changes from parent
window.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'themeChange') {
    if (event.data.isDark) document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  }
});