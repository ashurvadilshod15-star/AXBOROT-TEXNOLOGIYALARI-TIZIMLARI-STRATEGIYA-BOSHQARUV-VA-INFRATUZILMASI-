function natijaniTekshir() {
    let ball = 0;
    
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    
    if (q1 && q1.value === "1") ball++;
    if (q2 && q2.value === "1") ball++;
    
    const natija = document.getElementById("natija-matni");
    natija.innerText = "Sizning natijangiz: 2 ta savoldan " + ball + " ta to'g'ri javob!";
}
