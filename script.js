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

  swatches.forEach(swatch => {
    swatch.onclick = null; 
    swatch.addEventListener('click', () => {
      let color = swatch.style.backgroundColor;
      workspace.style.backgroundColor = color; 
      colorList.style.display = "none";
    }, { once: true });
  });
});

clear.addEventListener('click', () => {
  let confirm = window.confirm("¿Estás seguro de que quieres eliminar todas las notas del tablero?");
  if(confirm) {
    document.querySelectorAll('.note').forEach(note => note.remove());
  }
});

function createNote(type) {
  let note = document.createElement('div');
  note.classList.add('note', type);

  let noteOptions = document.createElement('div');
  noteOptions.classList.add('note-options');
  noteOptions.textContent = '···';
  noteOptions.style.display = "none"; 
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

  noteOptions.addEventListener('click', (e) => {
    e.stopPropagation(); 

    let existingMenu = note.querySelector('.note-menu');
    if (existingMenu) {
      existingMenu.remove();
    } else {
      let menu = document.createElement('div');
      menu.classList.add('note-menu');
      menu.style.position = 'absolute';
      menu.style.top = '30px';
      menu.style.right = '0';
      menu.style.background = '#fff';
      menu.style.border = '1px solid #ccc';
      menu.style.borderRadius = '4px';
      menu.style.boxShadow = '0 2px 6px rgba(0,0,0,0.2)';
      menu.style.display = 'flex';
      menu.style.gap = '5px';
      menu.style.padding = '5px';
      menu.style.zIndex = '50';

      let colorEdit = document.createElement('div');
      colorEdit.classList.add('color-edit');
      colorEdit.textContent = "🎨";
      colorEdit.style.cursor = 'pointer';
      colorEdit.addEventListener('click', (e) => {
        e.stopPropagation(); 
        colorList.style.display = colorList.style.display === "none" ? "flex" : "none";

        swatches.forEach(swatch => {
          swatch.onclick = null;
          swatch.addEventListener('click', () => {
            let color = swatch.style.backgroundColor;
            note.style.backgroundColor = color; 
            colorList.style.display = "none";    
            let closingMenu = note.querySelector('.note-menu');
            if (closingMenu) closingMenu.remove(); 
          }, { once: true });
        });
      });

      let deleteNoteBtn = document.createElement('div');
      deleteNoteBtn.classList.add('delete-note');
      deleteNoteBtn.textContent = "🗑️";
      deleteNoteBtn.style.cursor = 'pointer';
      deleteNoteBtn.addEventListener('click', () => {
        note.remove();
      });

      menu.appendChild(colorEdit);
      menu.appendChild(deleteNoteBtn);
      note.appendChild(menu);
    }
  });
}

interact('.note').draggable({
  inertia: true,
  modifiers: [
    interact.modifiers.restrictRect({
      restriction: 'parent',
      endOnly: true
    })
  ],
  listeners: {
    move (event) {
      let target = event.target
      let x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx
      let y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy
      target.style.transform = `translate(${x}px, ${y}px)`
      target.setAttribute('data-x', x)
      target.setAttribute('data-y', y)
    }
  }
}).resizable({
  edges: { left: true, right: true, bottom: true, top: true },
  listeners: {
    move (event) {
      let target = event.target
      let x = (parseFloat(target.getAttribute('data-x')) || 0)
      let y = (parseFloat(target.getAttribute('data-y')) || 0)

      target.style.width  = event.rect.width + 'px'
      target.style.height = event.rect.height + 'px'

      x += event.deltaRect.left
      y += event.deltaRect.top

      target.style.transform = `translate(${x}px, ${y}px)`
      target.setAttribute('data-x', x)
      target.setAttribute('data-y', y)
    }
  }
})

document.querySelector('.pdf').addEventListener('click', () => {
  let pdf = new jspdf.jsPDF();
  let y = 20;

  document.querySelectorAll('.note').forEach((note, i) => {
    let text = note.querySelector('.note-content').innerText;
    pdf.text(`Nota ${i+1}: ${text}`, 10, y);
    y += 20;
  });

  pdf.save("mis-notas-texto.pdf");
});
