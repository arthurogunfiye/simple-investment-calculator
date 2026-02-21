import { calculateInvestmentResults } from '../util/investment';
import { Result } from '../components';

const Results = ({ userInput }) => {
  const results = calculateInvestmentResults(userInput);
  const initialInvestment =
    results[0].valueEndOfYear -
    results[0].interest -
    results[0].annualInvestment;

  return (
    <table id='result'>
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {results.map(result => {
          return (
            <Result
              key={result.year}
              data={result}
              initialInvestment={initialInvestment}
            />
          );
        })}
      </tbody>
    </table>
  );
};

export default Results;
