function Generate(Length, pLowerCase, pSplChrs, pUpperCase, numbers) {

    let allowedChars = "";
    let newPassword = "";
    allowedChars += pSplChrs ? "!@#$%^&*()_+><?" : ""
    allowedChars += pLowerCase ? "abcdefghijklmnopqrstuvwxyz" : ""
    allowedChars += pUpperCase ? "ABSCDEFGHIJKLMNOPRSTUVWXYZ" : ""
    allowedChars += numbers ? "1234567890" : ""

    if (Length <= 0 || allowedChars === "") {
        console.log("You're Character Length should be atleast 1 or set you're value to true");
    }
    for (let i = 0; i < Length; i++) {
        const randomNumber = Math.floor(Math.random() * allowedChars.length);
        newPassword += allowedChars[randomNumber];
    }
    
    return newPassword;
}


const Length = 12;
const pLowerCase = true;
const pUpperCase = true;
const pSplChrs = true;
const numbers = true;

console.log(Generate(Length, pLowerCase, pSplChrs, pUpperCase, numbers))
