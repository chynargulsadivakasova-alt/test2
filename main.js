


// 1
for (let i = 1; i <= 3; i++) {
let name = prompt(`Гость ${i} из 3. Введите имя:`);

if (name === null) {
console.log(`Гость ${i}: нажал Отмена — регистрация прервана.`);
alert("Регистрация прервана.");
break;
}

console.log(`Гость ${i}: имя = "${name}"`);

// 2
let age = null;

while (true) {
let input = prompt(`Гость ${i} (${name}). Введите возраст:`);

if (input === null || input.trim() === "") {
alert("Возраст не может быть пустым.");
continue;
}

let parsed = Number(input);

if (isNaN(parsed) || !Number.isInteger(parsed) || parsed < 0) {
alert("Введите корректное целое число.");
continue;
}

age = parsed;
break;
}

console.log(`Гость ${i}: возраст = ${age}`);

// 3
if (name.toLowerCase() === "admin") {
console.log(`Гость ${i}: ADMIN — доступ разрешён.`);
alert(`Добро пожаловать, Admin!`);

} else if (age >= 18) {
console.log(`Гость ${i}: доступ разрешён.`);
alert(`Добро пожаловать, ${name}!`);

} else {
let yearsLeft = 18 - age;
console.log(`Гость ${i}: доступ запрещён.`);

alert(`Извините, ${name}. До совершеннолетия: ${yearsLeft} лет.`);
}
}

console.log("=== Регистрация завершена ===");