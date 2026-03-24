const fileIn = document.getElementById('file-input');
const mainImg = document.getElementById('main-img');

fileIn.onchange = () => {
    const file = fileIn.files[0];
    if (!file) return;

    const fd = new FormData();
    fd.append('file', file);

    fetch('/analyze', { method: 'POST', body: fd })
    .then(r => r.json())
    .then(data => {
        mainImg.src = data.img;
        mainImg.style.display = 'block';

        document.getElementById('out-diag').innerText = data.diag;
        document.getElementById('out-conf').innerText = data.conf + "%";
        document.getElementById('an-qual').innerText = data.qual;

        document.getElementById('out-symptoms').innerText = data.symptoms;
        document.getElementById('out-spread').innerText = data.spread;
        document.getElementById('out-alert').innerText = data.alert;
        document.getElementById('out-proto').innerText = data.proto;
    });
};