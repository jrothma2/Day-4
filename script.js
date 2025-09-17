document.getElementById('calculateBtn').addEventListener('click', function() {
    console.log('Calculate button clicked.');
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value);
    const loanTerm = parseFloat(document.getElementById('loanTerm').value);
    console.log('Parsed values: ', { loanAmount, interestRate, loanTerm });

    if (isNaN(loanAmount) || isNaN(interestRate) || isNaN(loanTerm) || loanAmount <= 0 || interestRate < 0 || loanTerm <= 0) {
        console.log('Invalid input detected. Displaying error message.');
        document.getElementById('monthlyPayment').textContent = 'Please enter valid numbers for all fields.';
        return;
    }

    const principal = loanAmount;
    const monthlyInterestRate = (interestRate / 100) / 12;
    const numberOfPayments = loanTerm * 12;
    console.log('Calculated values: ', { principal, monthlyInterestRate, numberOfPayments });

    let monthlyPayment = 0;

    if (monthlyInterestRate === 0) {
        console.log('Monthly interest rate is zero. Calculating payment without interest.');
        monthlyPayment = principal / numberOfPayments;
    } else {
        console.log('Monthly interest rate is non-zero. Calculating payment with interest.');
        monthlyPayment = principal * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    }
    console.log('Monthly payment calculated: ', monthlyPayment.toFixed(2));
    document.getElementById('monthlyPayment').textContent = `$${monthlyPayment.toFixed(2)}`;
});
