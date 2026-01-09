function loadNotes() {
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    const list = document.getElementById("notes-list");
    list.innerHTML = "";

    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.className = "note-box";
        div.innerHTML = `
            <p>${note}</p>
            <button class="note-delete" onclick="deleteNote(${index})">X</button>
        `;
        list.appendChild(div);
    });
}

function addNote() {
    const input = document.getElementById("note-input");
    const text = input.value.trim();

    if (text === "") {
        alert("Note is empty!");
        return;
    }

    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(text);
    localStorage.setItem("notes", JSON.stringify(notes));

    input.value = "";
    loadNotes();
}

function deleteNote(index) {
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
}