// ts function that returns a promise with resolve and reject for the outcomes
const diceRoll = () => {
    return new Promise((resolve, reject) => {
        let result = Math.floor(Math.random() * 6) +1; // Math.floor(Math.random()) gives a random integer, in this case between 1 and 6
        if (result == 2 || result == 4 || result == 6) { // id dice roll is 2, 4 or 6
            resolve(`You rolled a ${result}! We have a winner!`); // winner message if the result is an even number
        } else { // else if dice roll is 1, 3 or 5
            reject(`Oh no, that's a ${result}. You lost!`); // loser message if the result is an odd number
        }
    });
};

// calling the function to handle the promise
diceRoll()
    .then((message) => {
        console.log(message); // console log the winner message
        fetchAdvice(); // fetch advice if the user wins
    })
    .catch((error) => {
        console.error(error); // console log the loser message
        fetchRon(); // fetch Ron Swanson quote if the user loses
    });

const fetchAdvice = () =>
    fetch('https://api.adviceslip.com/advice') // fetching data from the Advice Slip API
        .then((response) => response.json())
        .then((data) => {
            console.log(`Advice for winning: ${data.slip.advice}`); // displaying a random advice in the console
        })
        .catch((error) => {
            console.error('Error fetching advice:', error); // handling any errors
        });

const fetchRon = () =>
    fetch('https://ron-swanson-quotes.herokuapp.com/v2/quotes') // fetching data from the Ron Swanson Quotes API
        .then((response) => response.json())
        .then((data) => {
            console.log(`Chin up. Here's a word of wisdom from Ron Swanson: ${data[0]}`); // displaying a random quote in the console
        })
        .catch((error) => {
            console.error('Error fetching quote:', error); // handling any errors
        });