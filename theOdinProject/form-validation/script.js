// Form elements
const detailsField = document.getElementById("details");

// Buttons
const editBtn = document.getElementById("edit");
const submitBtn = document.getElementById("submit");

// Buttons event listeners
editBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const disabledStatus = detailsField.disabled;
    if (disabledStatus) {
        detailsField.disabled = false;
        editBtn.innerText = "Stop editing";
    } else {
        detailsField.disabled = true;
        editBtn.innerText = "Edit";
    }
});