// Запит числа у користувача через діалогове вікно
let number = prompt("Введіть число для таблиці множення:");

// Перетворюємо введене значення у число
number = Number(number);

if (isNaN(number)) {
    console.log("Будь ласка, введіть коректне число!");
} else {
    console.log(`Таблиця множення для числа ${number}:`);
    
    // Цикл від 1 до 10
    for (let i = 1; i <= 10; i++) {
        console.log(`${number} x ${i} = ${number * i}`);
    }
}