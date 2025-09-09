// ts function that returns a promise with resolve and reject for the outcomes
const diceRoll = () => {
    return new Promise((resolve, reject) => {
        const outcome = Math.floor(Math.random() * 6) + 1; // Random number between 1 and 6
        outcome % 2 === 0 ? resolve(`You rolled a ${outcome}! We have a winner!`) : reject(`Oh no, that's a ${outcome}. You lost!`);
        // if the outcome ends up being 0 when divided by 2, we resolve the promise witha winners message, else we reject it with a losers message
    });
}

const handleDiceRoll = async () => { // async function to handle the dice roll
    try {
        const result = await diceRoll(); // wait for the promise to resolve or reject
        console.log(result); // log the result to the console
        const response = await fetch('https://api.adviceslip.com/advice'); // fetch advice from the api if the user wins
        const data = await response.json(); // parse the response as json
        console.log(`Advice for winning: ${data.slip.advice}`); // log the advice to the console
    } catch (error) {
        console.error(error); // log the error to the console if the promise is rejected
        const response = await fetch('https://ron-swanson-quotes.herokuapp.com/v2/quotes'); // fetch a quote if the user loses
        const data = await response.json();
        console.log(`Chin up. Here's a word of wisdom from Ron Swanson: ${data[0]}`); // log the quote to the console
    }
};

handleDiceRoll(); // call the function to handle the dice roll