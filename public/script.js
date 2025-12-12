const form = document.getElementById('bmiForm');
const resultDiv = document.getElementById('result');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    if (weight <= 0 || height <= 0) {
        alert("Please enter positive numbers for weight and height.");
        return;
    }

    resultDiv.className = '';
    resultDiv.innerHTML = '';

    try {
        const res = await fetch('/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ weight, height })
        });

        const data = await res.json();

        if (res.ok) {
            resultDiv.innerHTML = `
                <p>BMI: ${data.data.bmi}</p>
                <p>Category: ${data.data.category}</p>
            `;

            switch (data.data.category) {
                case 'Normal weight':
                    resultDiv.classList.add('normal');
                    break;
                case 'Overweight':
                    resultDiv.classList.add('overweight');
                    break;
                case 'Obese':
                    resultDiv.classList.add('obese');
                    break;
                case 'Underweight':
                    resultDiv.classList.add('underweight');
                    break;
            }

        } else {
            resultDiv.innerHTML = `<p style="color:red;">${data.message}</p>`;
        }

    } catch (err) {
        resultDiv.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
    }
});