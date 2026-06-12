function productOfThree(num1, num2, num3) {
    return num1 * num2 * num3;
}

function calculateProduct() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let num3 = Number(document.getElementById("num3").value);

    let total = productOfThree(num1, num2, num3);

    document.getElementById("result").textContent =
        `The product of the 3 numbers is ${total}`;
}