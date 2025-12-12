import express, { Request, Response } from 'express'
import path from 'path';

const app = express();
const port = 3000;

app.use(express.json());

app.use('/public', express.static(path.join(__dirname, '../public')));

app.get('/', (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

type CalculateReq = {
    weight: number;
    height: number;
}

app.post('/calculate', (req: Request, res: Response) => {
    const { weight, height } = req.body as CalculateReq;

    if (!weight || !height || weight <= 0 || height <= 0) {
        return res
            .status(400)
            .json({
                message: "Invalid input"
            });
    }
    const heightInMeters = height / 100;

    const bmi = weight / (heightInMeters * heightInMeters);
    const bmiFixed = bmi.toFixed(2);

    let category = '';

    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal weight';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }

    return res
        .status(200)
        .json({
            message: "Success!",
            data: {
                bmi: bmiFixed,
                category: category
            }
        });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});