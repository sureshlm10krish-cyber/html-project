// Hostel Room Complaint Tracker
// Concepts used: variables, objects, arrays, loops, functions, DOM, events,
// regular expressions, localStorage and JSON.

var storageName = "hostelComplaintList";

// Object containing the available complaint categories.
var categories = {
    "Electrical": {
        "Lights and Fans": ["Fan not working", "Light not working", "Switch problem"],
        "Electrical Appliances": ["Geyser not working", "Socket not working"]
    },
    "Plumbing and Water": {
        "Bathroom": ["Tap leaking", "Flush not working", "Drain blocked"],
        "Water Supply": ["No water supply", "Water cooler not working"]
    },
    "Furniture": {
        "Bed and Storage": ["Bed broken", "Cupboard problem"],
        "Study Furniture": ["Table broken", "Chair broken"]
    },
    "Cleaning": {
        "Room Cleaning": ["Room not cleaned", "Dustbin not emptied"],
        "Pest Control": ["Mosquitoes", "Cockroaches"]
    },
    "Internet and Wi-Fi": {
        "Connectivity": ["No Wi-Fi", "Slow internet"]
    }
};


// Short function to select an HTML element by its ID.
function getElement(id) {
    return document.getElementById(id);
}

// Read complaint data from localStorage and convert JSON into an array.
function getComplaints() {
    var savedData = localStorage.getItem(storageName);
    if (savedData == null) {
        return [];
    }
    return JSON.parse(savedData);
}

// Convert the complaint array into JSON and save it in localStorage.
function saveComplaints(list) {
    localStorage.setItem(storageName, JSON.stringify(list));
}

// Change between Student and Track Progress pages.
function showPage(pageId, clickedButton) {
    var pages = document.getElementsByClassName("page");
    var buttons = document.getElementsByClassName("nav-btn");
    var i;

    for (i = 0; i < pages.length; i++) {
        pages[i].classList.add("hidden");
    }
    for (i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    getElement(pageId).classList.remove("hidden");
    clickedButton.classList.add("active");

}

// Add options to a dropdown using a loop.
function fillDropdown(dropdown, items, firstText) {
    dropdown.innerHTML = "";

    var firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = firstText;
    dropdown.appendChild(firstOption);

    var i;
    for (i = 0; i < items.length; i++) {
        var option = document.createElement("option");
        option.value = items[i];
        option.textContent = items[i];
        dropdown.appendChild(option);
    }
}

// Load master categories and clear the other two dropdowns.
function setupCategories() {
    fillDropdown(getElement("masterCategory"), Object.keys(categories), "Select a category");
    fillDropdown(getElement("category"), [], "Select a category");
    fillDropdown(getElement("subCategory"), [], "Select a category");
}

// When the master category changes, update the category dropdown.
getElement("masterCategory").addEventListener("change", function () {
    var selectedMaster = this.value;

    if (selectedMaster == "") {
        fillDropdown(getElement("category"), [], "Select a category");
    } else {
        var categoryList = Object.keys(categories[selectedMaster]);
        fillDropdown(getElement("category"), categoryList, "Select a category");
    }
    fillDropdown(getElement("subCategory"), [], "Select a category");
});

// When the category changes, update the subcategory dropdown.
getElement("category").addEventListener("change", function () {
    var master = getElement("masterCategory").value;
    var category = this.value;

    if (master != "" && category != "") {
        fillDropdown(getElement("subCategory"), categories[master][category], "Select a category");
    } else {
        fillDropdown(getElement("subCategory"), [], "Select a category");
    }
});

// Search categories using loops and string methods.
getElement("categorySearch").addEventListener("input", function () {
    var searchText = this.value.toLowerCase();
    var resultBox = getElement("searchResults");
    resultBox.innerHTML = "";

    if (searchText == "") {
        resultBox.classList.add("hidden");
        return;
    }

    var master;
    var category;
    var found = 0;

    for (master in categories) {
        for (category in categories[master]) {
            var subList = categories[master][category];
            var i;

            for (i = 0; i < subList.length; i++) {
                var sub = subList[i];
                var fullText = master + " " + category + " " + sub;

                if (fullText.toLowerCase().indexOf(searchText) != -1) {
                    var result = document.createElement("button");
                    result.type = "button";
                    result.className = "search-result";
                    result.textContent = master + " > " + category + " > " + sub;
                    result.setAttribute("data-master", master);
                    result.setAttribute("data-category", category);
                    result.setAttribute("data-sub", sub);
                    resultBox.appendChild(result);
                    found++;
                }
            }
        }
    }

    if (found == 0) {
        resultBox.textContent = "No matching category found.";
    }
    resultBox.classList.remove("hidden");
});

// Event delegation: detect which search result was clicked.
getElement("searchResults").addEventListener("click", function (event) {
    if (event.target.classList.contains("search-result")) {
        var master = event.target.getAttribute("data-master");
        var category = event.target.getAttribute("data-category");
        var sub = event.target.getAttribute("data-sub");

        getElement("masterCategory").value = master;
        getElement("masterCategory").dispatchEvent(new Event("change"));
        getElement("category").value = category;
        getElement("category").dispatchEvent(new Event("change"));
        getElement("subCategory").value = sub;
        getElement("categorySearch").value = event.target.textContent;
        getElement("searchResults").classList.add("hidden");
    }
});

// Update the description character counter.
getElement("description").addEventListener("input", function () {
    getElement("remaining").textContent = 500 - this.value.length;
});

// Display a popup message.
function showPopup(title, message) {
    getElement("popupTitle").textContent = title;
    getElement("popupText").textContent = message;
    getElement("popup").classList.remove("hidden");
}

function closePopup() {
    getElement("popup").classList.add("hidden");
}

// Show an error below a form field.
function showError(errorId, message) {
    getElement(errorId).textContent = message;
}

// Clear all form error messages.
function clearErrors() {
    var errors = document.getElementsByClassName("error");
    var i;
    for (i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }
}

// Validate the student form. Regular expressions check phone and registration format.
function checkForm() {
    clearErrors();
    var valid = true;

    var name = getElement("studentName").value.trim();
    var regNo = getElement("regNo").value.trim();
    var mobile = getElement("mobile").value.trim();
    var hostel = getElement("hostel").value;
    var room = getElement("room").value.trim();
    var master = getElement("masterCategory").value;
    var category = getElement("category").value;
    var sub = getElement("subCategory").value;
    var subject = getElement("subject").value.trim();
    var description = getElement("description").value.trim();

    if (name == "" || name.length < 3) {
        showError("nameError", "Please enter a name with at least 3 characters.");
        valid = false;
    }
    if (!/^[A-Za-z0-9]{5,15}$/.test(regNo)) {
        showError("regError", "Enter a valid registration number (5–15 letters or digits).");
        valid = false;
    }
    if (!/^[6-9][0-9]{9}$/.test(mobile)) {
        showError("mobileError", "Enter a valid 10-digit mobile number.");
        valid = false;
    }
    if (hostel == "") {
        showError("hostelError", "Please select your hostel block.");
        valid = false;
    }
    if (room == "") {
        showError("roomError", "Please enter your room number.");
        valid = false;
    }
    if (master == "") {
        showError("masterError", "Please select a master category.");
        valid = false;
    }
    if (category == "") {
        showError("categoryError", "Please select a category.");
        valid = false;
    }
    if (sub == "") {
        showError("subCategoryError", "Please select a subcategory.");
        valid = false;
    }
    if (subject.length < 5) {
        showError("subjectError", "Subject must contain at least 5 characters.");
        valid = false;
    }
    if (description.length < 10) {
        showError("descriptionError", "Description must contain at least 10 characters.");
        valid = false;
    }

    return valid;
}

// Generate the next complaint ID.
function makeComplaintId(list) {
    var number = list.length + 1;
    return "HCT-" + ("000" + number).slice(-4);
}

// Save a new complaint when the student submits the form.
getElement("complaintForm").addEventListener("submit", function (event) {
    event.preventDefault();

    if (checkForm() == false) {
        showPopup("Please check the form", "Correct the highlighted fields before submitting.");
        return;
    }

    var list = getComplaints();
    var imageFile = getElement("image").files[0];
    var imageName = "";

    if (imageFile) {
        imageName = imageFile.name;
    }

    var complaint = {
        id: makeComplaintId(list),
        name: getElement("studentName").value.trim(),
        regNo: getElement("regNo").value.trim().toUpperCase(),
        mobile: getElement("mobile").value.trim(),
        hostel: getElement("hostel").value,
        room: getElement("room").value.trim(),
        master: getElement("masterCategory").value,
        category: getElement("category").value,
        subCategory: getElement("subCategory").value,
        subject: getElement("subject").value.trim(),
        description: getElement("description").value.trim(),
        imageName: imageName,
        status: "Pending"
    };

    list.push(complaint);
    saveComplaints(list);

    showPopup("Complaint Submitted", "Your complaint ID is " + complaint.id + ". Use this ID or your registration number to track progress.");

    getElement("complaintForm").reset();
    getElement("remaining").textContent = "500";
    getElement("searchResults").classList.add("hidden");
    setupCategories();
});

// Search for complaints by registration number or complaint ID.
getElement("trackForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var searchValue = getElement("trackSearch").value.trim().toUpperCase();
    var list = getComplaints();
    var resultBox = getElement("trackResult");
    var message = getElement("trackMessage");

    resultBox.innerHTML = "";
    message.textContent = "";

    if (searchValue == "") {
        message.textContent = "Please enter your registration number or complaint ID.";
        return;
    }

    var found = false;
    var i;

    for (i = 0; i < list.length; i++) {
        if (list[i].regNo == searchValue || list[i].id == searchValue) {
            var card = document.createElement("div");
            card.className = "card";

            var heading = document.createElement("h3");
            heading.textContent = list[i].subject;

            var idText = document.createElement("p");
            idText.textContent = "Complaint ID: " + list[i].id;

            var categoryText = document.createElement("p");
            categoryText.textContent = "Category: " + list[i].master + " > " + list[i].category + " > " + list[i].subCategory;

            var statusText = document.createElement("p");
            statusText.className = "status-text";
            statusText.textContent = "Current Status: " + list[i].status;

            var descriptionText = document.createElement("p");
            descriptionText.textContent = "Description: " + list[i].description;

            card.appendChild(heading);
            card.appendChild(idText);
            card.appendChild(categoryText);
            card.appendChild(statusText);
            card.appendChild(descriptionText);
            resultBox.appendChild(card);
            found = true;
        }
    }

    if (found == false) {
        message.textContent = "No complaint was found. Please check the details.";
    }
});

// Start the website by setting up the category dropdowns.
setupCategories();
