function convertNumber() {
    const num = parseInt(document.getElementById("input").value);
    const format = document.getElementById("formalselect").value;
    const resultDiv = document.getElementById("result");

    if (isNaN(num)) {
        resultDiv.innerText = "Please enter a valid number.";
        resultDiv.style.color = "red";
        return;
    }

    let result = "";

    if (format === "octal") {
        result = num.toString(8);
    } else if (format === "binary") {
        result = num.toString(2);
    } else if (format === "hex") {
        result = num.toString(16).toUpperCase();
    }

    resultDiv.style.color = "black";
    resultDiv.innerText = `Converted Result: ${result}`;
}
