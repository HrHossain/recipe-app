
    const recipes = [
  {
    title: "Spaghetti Carbonara",
    ingredients: ["Spaghetti", "Eggs", "Parmesan Cheese", "Bacon"],
    instructions: "Cook pasta. Mix with eggs and cheese. Add bacon."
  },
  {
    title: "Chicken Curry",
    ingredients: ["Chicken", "Curry Powder", "Onions", "Tomatoes"],
    instructions: "Cook onions, add chicken, spices, and tomatoes."
  },
  {
    title: "Grilled Cheese Sandwich",
    ingredients: ["Bread", "Cheddar Cheese", "Butter"],
    instructions: "Butter bread, place cheese between slices, and grill."
  },
  {
    title: "Veggie Stir Fry",
    ingredients: ["Broccoli", "Carrots", "Bell Peppers", "Soy Sauce"],
    instructions: "Stir fry vegetables and add soy sauce."
  },
  {
    title: "Handi biriayani",
    ingredients: ["Spaghetti", "Eggs", "Parmesan Cheese", "Bacon"],
    instructions: "Cook pasta. Mix with eggs and cheese. Add bacon."
  },
  {
    title: "Kacci with Mutton",
    ingredients: ["Chicken", "Curry Powder", "Onions", "Tomatoes"],
    instructions: "Cook onions, add chicken, spices, and tomatoes."
  },
  {
    title: "Grilled Cheese Birani vai",
    ingredients: ["Bread", "Cheddar Cheese", "Butter"],
    instructions: "Butter bread, place cheese between slices, and grill."
  },
  {
    title: "Kabab in all",
    ingredients: ["Broccoli", "Carrots", "Bell Peppers", "Soy Sauce"],
    instructions: "Stir fry vegetables and add soy sauce."
  },
  {
    title: "Kabab in all",
    ingredients: ["Broccoli", "Carrots", "Bell Peppers", "Soy Sauce"],
    instructions: "Stir fry vegetables and add soy sauce."
  }
];
    const search = document.getElementById("search")
    const clearbtn = document.getElementById("clear")
    const recipeList = document.getElementById("recipe-list")
    const recippesClone = [...recipes]
    search.onkeyup = function(e){
      const term  = e.target.value.toLowerCase();
      
      const filtered = recipes.filter(recipe =>{
       return recipe.title.toLowerCase().includes(term)
      }
      )
      if(filtered){
        localStorage.setItem("lastTerm",filtered[0].title.toLowerCase())
         displayRecipeList(filtered)
      }else{
        recipeList.innerHTML = `<div>No Recipes Found</div>`;
      }
    }
    clearbtn.onclick =function (){
        search.value = ""
         displayRecipeList(recippesClone)
    }

    function displayRecipeList(recipes){
        recipeList.innerHTML = "";
        if(recipes.length > 0){
         recipes.forEach((recipe, index) => {
      recipeList.innerHTML += `
        <div class="recipe-item" data-index="${index}">
          <div class="title">${recipe.title}</div>
          <div class="details">
            <div class="ingredients">
              <strong>Ingredients:</strong>
              <ul>
                ${recipe.ingredients.map((list,index) => `<li>${list}</li>`).join("")}
              </ul>
            </div>
            <div class="instructions">
              <strong>Instructions:</strong>
              <p>${recipe.instructions}</p>
            </div>
          </div>
        </div>
      `;
    });
                }else{
                   recipeList.innerHTML = `<div>No Recipes Found</div>`;
                }
    }
    displayRecipeList(recippesClone)
    recipeList.addEventListener("click",(e)=>{

        if(e.target.classList.contains("title")){
            e.stopPropagation();
            const details = e.target.nextElementSibling
           details.classList.toggle("show")
        }
    })
    document.addEventListener("click",function(e){
        if (!e.target.classList.contains("title") || !e.target.closest(".details")) {
        const detailsWithShow = document.querySelectorAll(".details.show")
        detailsWithShow.forEach(showClass =>showClass.classList.remove("show"))
  }
    })

    window.addEventListener("DOMContentLoaded",()=>{
        const lastTerm = localStorage.getItem("lastTerm")
        
        if(lastTerm){
            search.value = lastTerm
            const filtered = recipes.filter(recipe =>recipe.title.toLowerCase().includes(lastTerm))
                 displayRecipeList(filtered)
        }else{
            displayRecipeList(recippesClone)
        }
    })
  