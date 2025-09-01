// Create the person object
let person = {
    fullName: 'Olowoyo Emmanuel Segun',
    age: 26,
    city: 'Ado-Ekiti',
    email: 'olowoyoemmanuel12@gmail.com',
    phone: '08100652892',
    interests: 'football',
    
    // Method to introduce the person
    introduce: function() {
        return `Hello, my name is ${this.fullName}. I am ${this.age} years old and I live in ${this.city}. You can contact me at ${this.email} or ${this.phone}. My interests include ${this.interests}.`;
    },
    
    // Method to update person details
    update: function(fullName, age, city, email, phone, interests) {
        this.fullName = fullName || this.fullName;
        this.age = parseInt(age) || this.age;
        this.city = city || this.city;
        this.email = email || this.email;
        this.phone = phone || this.phone;
        this.interests = interests || this.interests;
    },
    
    // Method to display person info
    displayInfo: function() {
        return `
            <p><strong>Name:</strong> ${this.fullName}</p>
            <p><strong>Age:</strong> ${this.age}</p>
            <p><strong>City:</strong> ${this.city}</p>
            <p><strong>Email:</strong> ${this.email}</p>
            <p><strong>Phone:</strong> ${this.phone}</p>
            <p><strong>Interests:</strong> ${this.interests}</p>
        `;
    }
};

// Function to handle form submission
const personForm = document.getElementById("person-form");
const personInfo = document.getElementById("person-info");

if (!personForm) {
    console.error("Error: Form with ID 'person-form' not found in the DOM.");
} else {
    personForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent form from submitting normally

        // Get form values
        const fullName = document.getElementById('full-name')?.value || '';
        const age = document.getElementById('age')?.value || '';
        const city = document.getElementById('city')?.value || '';
        const email = document.getElementById('email')?.value || '';
        const phone = document.getElementById('phone')?.value || '';
        const interests = document.getElementById('interest')?.value || '';

        // Update person object
        person.update(fullName, age, city, email, phone, interests);

        // Display introduction
        if (personInfo) {
            personInfo.innerHTML = person.displayInfo();
        } else {
            console.error("Error: Element with ID 'person-info' not found in the DOM.");
        }

        // Log for debugging
        console.log("Form submitted, updated person object:", person);
        console.log("Displayed info:", person.displayInfo());
    });
}

// Initial display of person info (optional)
if (personInfo) {
    personInfo.innerHTML = person.displayInfo();
} else {
    console.error("Error: Cannot display initial info, 'person-info' element not found.");
}

// Log the person object and introduce method for debugging
console.log("Initial person object:", person);
console.log("Initial introduce output:", person.introduce());