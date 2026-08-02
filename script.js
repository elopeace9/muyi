function nextScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showHearts() {
  const container = document.getElementById('hearts');
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (3 + Math.random() * 3) + 's';
    heart.style.fontSize = (16 + Math.random() * 30) + 'px';
    container.appendChild(heart);
  }

  setTimeout(() => {
    document.getElementById('forever').classList.remove('hidden');
  }, 1500);
}