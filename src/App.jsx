import { Header, Results, UserInput } from './components';
import { useState } from 'react';

function App() {
  const [userData, setUserData] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10
  });

  const isUserInputValid = userData.duration >= 1;

  const handleChange = (inputIdentifier, newValue) => {
    setUserData(prevUserData => {
      return {
        ...prevUserData,
        [inputIdentifier]: +newValue
      };
    });
  };

  return (
    <>
      <Header />
      <UserInput onChange={handleChange} userInput={userData} />
      {!isUserInputValid && (
        <p className='center'>Please enter a duration greater than zero</p>
      )}
      {isUserInputValid && <Results userInput={userData} />}
    </>
  );
}

export default App;
