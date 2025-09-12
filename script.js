let shapes = document.querySelectorAll('.tool-bar > div[data-note]');
let workspace = document.querySelector('.workspace'); 
let colorList = document.querySelector('.color-list');
let btnColors = document.getElementById('btn-colors');
let swatches = document.querySelectorAll('.color-swatch');
let clear = document.querySelector('.clear');

colorList.style.display = "none";

shapes.forEach(btn => {
  btn.addEventListener('click', () => {
    let type = btn.dataset.note;
    if(type) {
      createNote(type);
    }
  });
});

btnColors.addEventListener('click', () => {
  colorList.style.display = colorList.style.display === "none" ? "flex" : "none";
});

swatches.forEach(swatch => {
  swatch.addEventListener('click', () => {
    let color = swatch.style.backgroundColor;
    document.querySelectorAll('.note').forEach(note => note.style.backgroundColor = color);
  });
});

  function createNote(type) {
  let note = document.createElement('div');
  note.classList.add('note', type);

  let noteOptions = document.createElement('div');
  noteOptions.classList.add('note-options');
  noteOptions.innerHTML = '···';
  note.appendChild(noteOptions);

  let noteContent = document.createElement('div');
  noteContent.classList.add('note-content');
  noteContent.contentEditable = true;
  note.appendChild(noteContent);

  note.style.top = Math.floor(Math.random() * 300 + 50) + 'px';
  note.style.left = Math.floor(Math.random() * 300 + 50) + 'px';

  workspace.appendChild(note);
    note.addEventListener('mouseenter', () => {
      noteOptions.style.display = "flex"; 
    });

    note.addEventListener('mouseleave', () => {
      noteOptions.style.display = "none";
    });
  }