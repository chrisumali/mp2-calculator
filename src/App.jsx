import { useState } from 'react'
import './App.css'

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

function App() {
  
  const [contributions, setContributions] = useState({});

  function handleContributionChange(month, value) {
    setContributions(prev => {
      const updated = { ...prev, [month]: value };
      
      //setTotalContribution(total);
      return updated;
    });
  }

  const rows = months.map((month, index) => {
    const contribution = Number(contributions[month]) || 0;
    //toFixed() method rounds the number and formats it with exactly N decimal places.
    const dividendFactor = (12-index) / 12;
    const dividend = contribution * 0.0703 * dividendFactor;

    return { month, dividendFactor, contribution, dividend };
  });

  const totalContribution = rows.reduce((sum, row) => sum + (Number(row.contribution) || 0), 0);
  const totalDividend = rows.reduce((sum, row) => sum + (Number(row.dividend) || 0), 0);

  return (
    <>
      <div>
        <table>
          <thead>
            <tr>
              <th>Month</th>
              <th>Divident Factor</th>
              <th>Contribution</th>
              <th>Dividend</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({month, dividendFactor, dividend}) => {

              return (<tr key={month}>
                <td>{month}</td>
                <td>{dividendFactor.toFixed(2)}</td>
                <td><input type="text" id={month} value={contributions[month] ?? ''} onChange={(event) => handleContributionChange(month, event.target.value)}/></td>
                <td>{dividend.toFixed(2)}</td> 
              </tr>)
              }
            )}
          </tbody>
          <tfoot>
            <tr>
              <th>Total</th>
              <td></td>
              <td>{totalContribution.toFixed(2)}</td>
              <td>{totalDividend.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div>

      </div>
    </>
  )
}

export default App