console.log("🍋", "🫑", "🍞", "🥩", "🥛", "🥣", "🦞", "🥪");

//grab the add button element
const addBtn=document.querySelector("#add-btn");

//this function will add items to the users "cart"
const updateList=(event)=>{
    const icon= event.target;
    icon.classList.toggle("bi-bag");
    icon.classList.toggle("bi-bag-check");
    icon.classList.toggle("in-cart");
}; //end of updateList

//this function will remove the division
const removeItem=(event)=>{
    const icon=event.target;
    console.log(icon);
    icon.parentElement.remove();

}; //end of removeItem


//add button event listener
addBtn.addEventListener("click",()=>{
    //get the info from the user
    const itemInput =document.querySelector("#item");
    const emojiSelect =document.querySelector("#department");

    const item=itemInput.value.trim();
    const emoji=emojiSelect.value;

    if(item){
     //now create the devision
    const itemDiv=buildItem(emoji,item);
    //now add the div to the list
    document.querySelector(".right").append(itemDiv);
    }else{
        alert("Please enter a name fot the item.");
    }

    //user features
    itemInput.value=" ";
    itemInput.focus();
    emojiSelect.value="🥣";

});//end of add button listener



//this function will build the html for each item
function buildItem(emoji,item){
    //create the HTMl elements
    const itemDiv=document.createElement("div");
    const emojiSpan=document.createElement("span");
    const itemSpan=document.createElement("span");
    const bagIcon=document.createElement("i");
    const trashIcon=document.createElement("i");

    //add the text and class info
    itemDiv.className="item";
    emojiSpan.className="emoji";
    emojiSpan.innerText=emoji;
    itemSpan.className="item-description";
    itemSpan.innerText=item;
    bagIcon.className="bi bi-bag add-icon";
    bagIcon.addEventListener("click", updateList);
    //icon event listeners
    trashIcon.className="bi bi-trash delete-icon"
    trashIcon.addEventListener("click",removeItem);

    //build the component
    itemDiv.append(emojiSpan,itemSpan,bagIcon,trashIcon);

    return itemDiv;

}; //end of builf item function