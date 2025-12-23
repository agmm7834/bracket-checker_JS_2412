function qavslarniTekshir(matn) {
    const stek = [];
    const juftlar = {
        ')': '(',
        ']': '[',
        '}': '{'
    };
    
    for (const belgi of matn) {
        if (belgi === '(' || belgi === '[' || belgi === '{') {
            stek.push(belgi);
        } else if (belgi === ')' || belgi === ']' || belgi === '}') {
            if (stek.length === 0 || stek.pop() !== juftlar[belgi]) {
                return false;
            }
        }
    }
    
    return stek.length === 0;
}

const testMisollar = [
    "([we]}",
    "()",
    "()[]{}",
    "(]",
    "([)]",
    "{[]}",
    "((()))",
    "(()",
    "hello(world)",
    "{a[b(c)d]e}",
    ""
];

console.log("=".repeat(50));
console.log("QAVSLARNI TEKSHIRISH DASTURI");
console.log("=".repeat(50));
console.log();

testMisollar.forEach(matn => {
    const natija = qavslarniTekshir(matn);
    const holat = natija ? "✓ To'g'ri" : "✗ Noto'g'ri";
    console.log(`${matn.padEnd(20)} → ${holat}`);
});

console.log();
console.log("=".repeat(50));
console.log("\nO'zingizning matnni kiriting:");

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Matn: ', foydalanuvchiMatni => {
    const natija = qavslarniTekshir(foydalanuvchiMatni);
    
    if (natija) {
        console.log("✓ Qavslar to'g'ri ochilgan va yopilgan!");
    } else {
        console.log("✗ Qavslar noto'g'ri!");
    }
    
    readline.close();
});
