document.getElementById('calculateBtn').addEventListener('click', function() {
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value);
    const loanTerm = parseFloat(document.getElementById('loanTerm').value);

    if (isNaN(loanAmount) || isNaN(interestRate) || isNaN(loanTerm) || loanAmount <= 0 || interestRate < 0 || loanTerm <= 0) {
        document.getElementById('monthlyPayment').textContent = 'Please enter valid numbers for all fields.';
        return;
    }

    const principal = loanAmount;
    const monthlyInterestRate = (interestRate / 100) / 12;
    const numberOfPayments = loanTerm * 12;

    let monthlyPayment = 0;

    if (monthlyInterestRate === 0) {
        monthlyPayment = principal / numberOfPayments;
    } else {
        monthlyPayment = principal * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    }

    document.getElementById('monthlyPayment').textContent = `$${monthlyPayment.toFixed(2)}`;
});
