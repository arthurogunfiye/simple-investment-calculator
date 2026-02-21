import { formatter } from '../util/investment';

const Result = ({ data, initialInvestment }) => {
  const totalInterestValue =
    data.valueEndOfYear - data.annualInvestment * data.year - initialInvestment;

  const totalAmountInvested = data.valueEndOfYear - totalInterestValue;

  return (
    <tr>
      <td className='center'>{data.year}</td>
      <td className='center'>{formatter.format(data.valueEndOfYear)}</td>
      <td className='center'>{formatter.format(data.interest)}</td>
      <td className='center'>{formatter.format(totalInterestValue)}</td>
      <td className='center'>{formatter.format(totalAmountInvested)}</td>
    </tr>
  );
};

export default Result;
