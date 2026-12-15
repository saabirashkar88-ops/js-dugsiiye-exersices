
const color = document.querySelector('#color');
const preview = document.querySelector('#preview');
const history = document.querySelector('#history');

color.addEventListener('change', function() {

    preview.style.backgroundColor = color.value;

    const newColor = document.createElement('div');

    newColor.classList.add('color-item');

    newColor.style.backgroundColor = color.value;

    newColor.title = color.value;

    history.appendChild(newColor);

});
