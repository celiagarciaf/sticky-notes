let shapes = document.querySelectorAll('.tool-bar div');
let workspace = document.querySelector('.workspace'); 

shapes.forEach(shape => {
  shape.addEventListener('click', () => {
    let type = shape.dataset.note; 
    createNote(type);
  });
});

function createNote(type) {
    let note = document.createElement("div");
    note.classList.add("note", type);
    note.contentEditable = true;
    note.style.position = "absolute";
    note.style.top = "100px";
    note.style.left ="100px";

    workspace.appendChild(note);
}

