let main = document.getElementById("main");
let body = document.querySelector("body")
let form=document.getElementById("myForm");
let tags = document.querySelector(".tags")
let category = document.getElementById("category");
let addingTag = document.querySelector(".addingTag");
let newTagOverlay = document.querySelector(".newTagOverlay");
let noteViewOverlay = document.querySelector(".noteViewOverlay")
let noteViewContain = document.querySelector(".noteViewContain");
let NewNoteOverlay = document.querySelector(".NewNoteOverlay");
let continueLearningCardList = document.querySelector(".continueLearningCardList")
let noteList=[];
let categoryList = 
[
    {value:"html",name:"HTML"},
    {value:"css",name:"CSS"},
    {value:"javascript",name:"JAVASCRIPT"}      
];





lodeLocal();
renderNotes();
renderTag();





// do the work of add button added event listener to main
// when add button is clicked, show the overlay of new note form 
main.addEventListener("click", function (e) {
    if (e.target.closest(".addButton")) {
        NewNoteOverlay.style.display = "flex";
    }

    else if (e.target.closest(".continueLearningCard")){
        noteViewOverlay.style.display="flex";

        noteView(e.target.id)
    };
});

// added event listener to NewNoteOverlay to close the overlay 
// when cancel button is clicked or when user clicks outside the form then the overlay will be closed
// when save button is clicked, the note will be added to the noteList and the overlay will be closed
NewNoteOverlay.addEventListener("click", function (e) {
    if (e.target.closest(".formCancel")) {
        NewNoteOverlay.style.display = "none";
    }

    else if (e.target.closest(".formSave")) {
        e.preventDefault();
        addNote();
    }

    else if (e.target.className===("NewNoteOverlay")) {
        NewNoteOverlay.style.display = "none";
    };
    if (e.target.className===("addingTag")){
        print("yes")
    };
});

newTagOverlay.addEventListener("click",function(e){
    if(e.target.closest(".NewTagSave")){
        e.preventDefault();
    }
    else if(e.target.className==="newTagOverlay"){
        newTagOverlay.style.display="none";
    };
});

noteViewOverlay.addEventListener("click",function(e){
    if(e.target.className==="noteViewOverlay"){
        noteViewOverlay.style.display="none";
    }
   if(e.target.closest(".noteViewDeleteButton")){
        deleteNotes(e.target.id)
    }
})








function print(p){
    console.log(p);
}


function saveLocal(){
    localStorage.setItem("noteList",JSON.stringify(noteList))
}


function lodeLocal(){
    localSave = JSON.parse(localStorage.getItem("noteList"))
    if (localSave!==null){
        noteList=localSave;
    }
}


function addNote() {
    // function to add note to the noteList and render the notes
    // the note have these properties: id, title, category, note, favorite

    NewNoteOverlay.style.display = "none";
    let data = new FormData(form);  //data is an object that contains the form data 
    let favoriteNote = data.get("Favorite")==="on"? true:false;
    // the note is a variable that contains the note object, which is created using the form data
    let note = {
        id: Date.now(),
        title:data.get("title"),
        category: data.get("category"),
        note: data.get("notes"),
        favorite: favoriteNote
    };
    // the note is pushed to the noteList array
    // the noteList is then rendered using the renderNotes() function
    noteList.push(note);
    form.reset();  // the form is reset after the note is added
    renderNotes();
    saveLocal();
}


function renderNotes() {

    continueLearningCardList.innerHTML=""
    noteList.forEach((note) => {
        let fav = note.favorite===true ? "fa-solid fa-star":"" ;
        let noteCard = document.createElement("div");
        noteCard.className = "continueLearningCard";
        noteCard.id = note.id;
        noteCard.innerHTML = `

            <div class="cardText" id="${note.id}">
                <h3 id="${note.id}">${note.title}</h3>
                <p id="${note.id}">${note.note}</p>
            </div>

            <div class="cardFooter" id="${note.id}">
                <h3 id="${note.id}">${note.category}</h3>
               <i id="${note.id}" class="${fav}" ></i>
            </div>
        `;
        continueLearningCardList.append(noteCard)
    });
}



function renderTag(){
    tags.innerHTML=``;
    categoryList.forEach(tag=>{
        let newTag = document.createElement("button");
        newTag.innerText=tag.name;
        tags.append(newTag);
    });
    let newTag = document.createElement("button");
    newTag.className="newTag"
    newTag.innerHTML=`<i class="fa-solid fa-circle-plus"></i>Add Tag`
    tags.append(newTag)
} 

function noteView(id){
    let note = noteList.find(note=>note.id===Number(id));
    noteViewOverlay.innerHTML= ``;
    let fav = note.favorite===true ? "fa-solid fa-star":"" ;
    let noteView = document.createElement("div");
    noteView.className = "noteViewContain";
    noteView.innerHTML = `
       
            <div class="noteViewHeard">
                <h3>${note.title}</h3>
                <textarea>${note.note}</textarea>
            </div>
            <div class="noteViewFoot">
                <div class="noteViewFootTasks">
                    <p>${note.category}</p>
                    <i class="${fav}"></i>
                </div>
                <div class="noteViewButtons">
                    <button id="${note.id}" class="noteViewEditButton"><i id="${note.id}" class="fa-solid fa-pen-to-square"></i>Edit</button>
                    <button id="${note.id}" class="noteViewDeleteButton"><i id="${note.id}" class="fa-solid fa-trash-can "></i>Delete</button>
                </div>
            </div>
     
    `;
    noteViewOverlay.append(noteView)

}

function deleteNotes(id){
    let FilteredNote = noteList.filter(note=>note.id!==Number(id));
    noteList=FilteredNote
    saveLocal();
    noteViewOverlay.style.display="none";
    renderNotes();
}