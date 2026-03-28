// 1. Berilgan array
let numbers = [2, 4, 9, 10, 45, 67, 8, 90];

// 2. Juft sonlarni yig'ish uchun yangi bo'sh array
let evenNumbers = [];

// 3. For tsikli yordamida arrayni aylanib chiqish
for (let i = 0; i < numbers.length; i++) {
    // Agar son 2 ga qoldiqsiz bo'linsa, u juft son
    if (numbers[i] % 2 === 0) {
        evenNumbers.push(numbers[i]); // Yangi arrayga qo'shish
    }
}

// 4. Natijalarni konsolga chiqarish
console.log("Asl array:", numbers);
console.log("Juft sonlar arrayi:", evenNumbers);
