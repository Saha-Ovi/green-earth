const categoriesContainer=document.getElementById("categoriesContainer");
const treesContainer=document.getElementById("treesContainer");
const loadingSpinner=document.getElementById("loadingSpinner");
const allTreesBtn=document.getElementById("allTrees");

// spinner show and hide
const showLoadingSpinner=()=>
{
    loadingSpinner.classList.remove("hidden");
    treesContainer.classList.add("hidden");
}

const hideLoadingSpinner=()=>
{
     treesContainer.classList.remove("hidden");
     loadingSpinner.classList.add("hidden");
}

// categories show and hide
async function loadCategories()
{
    const res=await fetch("https://openapi.programming-hero.com/api/categories");
    const data=await res.json();
    // console.log(data);
    // console.log(data.categories);
    data.categories.forEach(category => {
        // console.log(category);
        const btn=document.createElement("button");
        btn.classList="btn btn-primary w-full";
        btn.textContent=category.category_name;
        btn.onclick=()=>selectCategory(category.id,btn);
        categoriesContainer.append(btn);
    });
}

async function selectCategory(categoryId,btn)
{
  showLoadingSpinner();

  // active function on button
  // console.log(categoryId,btn);
  const allButtons=document.querySelectorAll("#categoriesContainer button, #allTrees");
  allButtons.forEach(button=>
  {
    button.classList.remove("btn-primary");
    button.classList.add("btn-outline");
  }
  )
  btn.classList.add("btn-primary");
  btn.classList.remove("btn-outline");

    // data push to category wise 
  const res=await fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
  const data= await res.json();
  // console.log(data.plants);
  displayTress(data.plants);
  hideLoadingSpinner();

}

allTreesBtn.addEventListener("click",()=>
{
  // showLoadingSpinner();
   const allButtons=document.querySelectorAll("#categoriesContainer button, #allTrees");
  allButtons.forEach(button=>
  {
    button.classList.remove("btn-primary");
    button.classList.add("btn-outline");
  }
  )
    allTreesBtn.classList.add("btn-primary");
    allTreesBtn.classList.remove("btn-outline");
    // hideLoadingSpinner();
    loadTress();
});

// loading tress
async function loadTress()
{   
    showLoadingSpinner();
    const res=await fetch("https://openapi.programming-hero.com/api/plants");
    const data=await res.json();
    displayTress(data.plants);
    hideLoadingSpinner();
}

// display tress
const displayTress=(trees)=>
{
  treesContainer.innerHTML="";
    trees.forEach(tree=>
    {
        const card=document.createElement("div");
        card.classList="card bg-base-100 shadow-sm";
        card.innerHTML=`
              <figure>
                <img
                  src="${tree.image}"
                  alt="${tree.name}"
                  class="w-full h-48 object-cover cursor-pointer"
                />
              </figure>
              <div class="card-body space-y-3">
                <h2 class="card-title">${tree.name}</h2>
                <p class="line-clamp-3">${tree.description} </p>
                <div class="badge badge-outline badge-success">${tree.category} </div>
                <div class="card-actions justify-between items-center">
                  <p class="text-[#4ade80] text-xl font-bold">$${tree.price}</p>
                  <button class="btn btn-primary">Buy Now</button>
                </div>
              </div>
            
        
        `
        treesContainer.append(card);
    }
    )
}
loadCategories();
loadTress();