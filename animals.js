//Pet data objects

const petsData = [
    {
        petName: "Stella",
        age: 7,
        weightInKilos: 24,
        breed: "Dalmation"
    },

    {
        petName: "Cody",
        age: 8,
        weightInKilos: 22,
        breed: "Corgi"
    },

    {
        petName: "Mango",
        age: 2,
        weightInKilos: 11,
        breed: "Persian"
    },

    {
        petName: "Lucy",
        age: 4,
        weightInKilos: 35,
        breed: "Ball Python"
    },
    
    {
        petName: "Buhmie",
        age: 1,
        weightInKilos: 28,
        breed: "Bull-dog"
    }
];

function showInfo(){
    const userInput = document.querySelector("#petNum").value; //Gets user input as string
    const index = parseInt(userInput) - 1; //Converts string to number
    const output = document.querySelector(".selectedPetInfo"); //Looks for selected element

    if (isNaN(index) || index < 0 || index >= petsData.length){ //Validation
        output.textContent = "Please enter a valid number. Between 1 and " + petsData.length + ".";
        return;
    }

    const pet = petsData[index];
    output.textContent = `${pet.petName} is ${pet.age} years old. This animal weighs ${pet.weightInKilos} kilos and is a ${pet.breed} breed.`; //Output
}