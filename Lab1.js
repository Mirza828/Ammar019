// Task: 1
function add(a, b) {
    if (a === undefined || b === undefined) {
        return "Error: One or both arguments are missing.";
    }
    return a + b;
}

function subtract(a = 0, b = 0) {
    return a - b;
}

function multiply(...args) {
    if (args.length === 0) return 0;
    let result = 1;
    for (let num of args) {
        result *= num;
    }
    return result;
}

function divide() {
    if (arguments.length < 2) return "Error: At least 2 values needed for division.";
    let result = arguments[0];
    for (let i = 1; i < arguments.length; i++) {
        if (arguments[i] === 0) return "Error: Cannot divide by zero.";
        result /= arguments[i];
    }
    return result;
}

console.log("Add: ", add(10));                   
console.log("Subtract: ", subtract(10));         
console.log("Multiply: ", multiply(2, 3, 4));    
console.log("Divide: ", divide(100, 2, 5));      







// Task: 2
function SolveThis(obj) {
    let result = {};

    for (let key in obj) {
        let values = obj[key];

        switch (key) {
            case 'sum':
                result[key] = values.reduce((acc, val) => acc + val, 0);
                break;
            case 'max':
                result[key] = Math.max(...values);
                break;
            case 'min':
                result[key] = Math.min(...values);
                break;
            case 'abs':
                result[key] = values.map(v => Math.abs(v));
                break;
            case 'ceil':
                result[key] = values.map(v => Math.ceil(v));
                break;
            case 'floor':
                result[key] = values.map(v => Math.floor(v));
                break;
            case 'round':
                result[key] = values.map(v => Math.round(v));
                break;
            case 'random':
                result[key] = values.map(() => Math.random());
                break;
            default:
                result[key] = "Unsupported operation";
        }
    }

    return result;
}


let inputObj = {
    sum: [3, 2, 4],
    max: [2, 4, 3, 5],
    min: [5, 3, 4, 3],
    abs: [-5, -2, 7],
    ceil: [2.3, 3.1],
    floor: [3.7, 4.9],
    round: [2.5, 3.3],
    random: [1, 1, 1] 
};

let output = SolveThis(inputObj);
console.log(output);
