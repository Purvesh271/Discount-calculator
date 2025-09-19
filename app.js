let btn = document.querySelector("button");

function calculateDiscount() {
    let price = document.getElementById("price").value;
    let discount = document.getElementById("discount").value;

    if (price === "" || discount === "") {
        document.getElementById("result").innerHTML = "⚠ Please enter both fields!";
        return;
    }

    price = parseFloat(price);
    discount = parseFloat(discount);

    if (isNaN(price) || isNaN(discount)) {
        document.getElementById("result").innerHTML = "⚠ Enter valid numbers!";
        return;
    }

    if (discount < 0 || discount > 100) {
        document.getElementById("result").innerHTML = "⚠ Enter discount between 0-100%";
        return;
    }

    let discountAmount = (price * discount) / 100;
    let finalPrice = price - discountAmount;

    document.getElementById("result").innerHTML = `
    💰 Final Price: ₹${finalPrice.toFixed(2)} <br>
    🎉 You Save: ₹${discountAmount.toFixed(2)}
    `;
}

btn.addEventListener("click", calculateDiscount);

document.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        calculateDiscount();
    }
});

