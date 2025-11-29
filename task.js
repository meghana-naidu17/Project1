function calculate() {
    const units = parseInt(document.getElementById('units').value);
    let total = 0;

    if (units > 0 && units <= 100) {
        total = units * 5;
    }

    else if (units > 100 && units <= 200) {
        total = (100 * 5) + ((units - 100) * 7);
    }

    else if (units > 200) {
        total = (100 * 5) + (100 * 7) + ((units - 200) * 10);
    }

    document.getElementById('total').textContent = `Total Electricity Bill: ${total} rupees`;
}