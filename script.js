document.getElementById('yesBtn').addEventListener('click', function() {
    document.getElementById('response').innerText = 'OLÉEEEEE ¡Feliz San Valentín, mi negra! Te quiero mucho 💐❤️';
    document.getElementById('response').style.display = 'block';
    document.getElementById('noBtn').style.display = 'none';
});

document.getElementById('noBtn').addEventListener('mouseover', function() {
    const button = this;
    const x = Math.random() * (window.innerWidth - button.offsetWidth);
    const y = Math.random() * (window.innerHeight - button.offsetHeight);
    button.style.position = 'absolute';
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
});