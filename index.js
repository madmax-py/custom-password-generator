const uppercase = ["ABCDEFGHIJKLMNOPQRSTUVWXYZ", true]
const lowercase = ["abcdefghijklmnopqrstuvwxyz", true]
const numbers = ["0123456789", true]
const special = ["!@#$%&*-_", true]

const passSize = 10;
let keys = ''
let password = ''

if (uppercase[1]) keys += uppercase[0];
if (lowercase[1]) keys += lowercase[0];
if (numbers[1]) keys += numbers[0];
if (special[1]) keys += special[0];

if(keys === ''){
    console.log('Nothing was applied')
}

else {
    const randomValues = new Uint32Array(passSize);
    window.crypto.getRandomValues(randomValues);

    for(let i = 0; i < passSize; i++){
        const randomIndex = randomValues[i] % keys.length;
        
        password += keys[randomIndex];
    }

    console.log(password);
}