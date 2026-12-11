document.documentElement.classList.add('js');
document.getElementById('an').textContent = new Date().getFullYear();

const butonMeniu = document.querySelector('.menu-button');
const meniu = document.getElementById('meniu');
butonMeniu.hidden = false;
butonMeniu.addEventListener('click', function () {
    const deschis = butonMeniu.getAttribute('aria-expanded') === 'true';
    butonMeniu.setAttribute('aria-expanded', String(!deschis));
    butonMeniu.textContent = deschis ? 'Meniu' : 'Închide';
    meniu.classList.toggle('open', !deschis);
});

document.addEventListener('keydown', function (eveniment) {
    if (eveniment.key === 'Escape' && meniu.classList.contains('open')) {
        meniu.classList.remove('open');
        butonMeniu.setAttribute('aria-expanded', 'false');
        butonMeniu.textContent = 'Meniu';
        butonMeniu.focus();
    }
});

const formular = document.getElementById('formular');
if (formular) {
    formular.addEventListener('submit', function (eveniment) {
        eveniment.preventDefault();
        const rezultat = document.getElementById('rezultat');
        const nume = document.getElementById('nume').value.trim();
        const mesaj = document.getElementById('mesaj').value.trim();
        if (!nume || mesaj.length < 10) {
            rezultat.textContent = 'Completează numele și scrie un mesaj de cel puțin 10 caractere, fără a număra spațiile de la margini.';
        } else {
            rezultat.textContent = 'Previzualizare pentru ' + nume + ':\n' + mesaj + '\n\nMesajul nu a fost trimis sau salvat.';
        }
        rezultat.hidden = false;
    });
}
