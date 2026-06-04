import '../pages/TransactionsPage.css'

export function TransactionList({transactions, onDelete, onEdit}) {

  console.log("in txn list")
  return (
      <div className="transactions-container">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Category</th>
              <th>Account</th>
              <th>Amount</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {transactions?.map((transaction, index) => (
              <tr key={transaction.transaction_id || index}>
                <td>{transaction.date}</td>
                <td>{transaction.type}</td>
                <td>{transaction.categoryName}</td>
                <td>{transaction.accountName}</td>
                <td>{transaction.amount}</td>
                <td>{transaction.description}</td>

                <td>
                  <button
                    className='edit-btn'
                    onClick={() => {onEdit(transaction)}}
                  >
                    Edit
                  </button>
                </td>

                <td>
                  <button
                    className='delete-btn'
                    onClick={() => onDelete(transaction.transaction_id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
}