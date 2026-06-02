import '../pages/TransactionsPage.css'

export function TransactionList({transactions}) {

  console.log("in txn list")
  return (
      <div className="transactions-container">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Description</th>
              <th>Category_Id</th>
              <th>Account_Id</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions?.map((transaction, index) => (
              <tr key={index}>
                <td>{transaction.date}</td>
                <td>{transaction.type}</td>
                <td>{transaction.description}</td>
                <td>{transaction.categoryId}</td>
                <td>{transaction.accountId}</td>
                <td>{transaction.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
}