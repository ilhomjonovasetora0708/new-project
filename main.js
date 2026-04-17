const wrapper = document.getElementById("box");
const input = document.getElementById("input");

let Students = [];

fetch("https://699d9b4283e60a406a46e1ba.mockapi.io/Students")
.then(response => response.json())
.then(data =>{
    console.log(data);
    Students = data;
    renderData(data)
    
})

input.addEventListener("input", (e) =>{
    const value = e.target.value.toLowerCase();

    const filter = Students.filter(el => el.name.toLowerCase().includes(value) );

    renderData(filter);
})


function renderData(data){
    const cards = data.map(el =>`
         <div class="card">
             <img src="${el.avatar}" alt="">
             <h1>${el.name}</h1>
          </div>
        
        
        `).join();

        wrapper.innerHTML = cards
}