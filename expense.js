document.addEventListener('DOMContentLoaded', function() {
    const expenseForm = document.getElementById('expense-form');
    const expenseList = document.getElementById('expense-list');
    const totalDiv = document.getElementById('total'); // new reference
    
    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    
    function renderExpenses() {
        expenseList.innerHTML = '';
        
        expenses.forEach(function(expense, index) {
            const li = document.createElement('li');
            li.innerHTML = `<span>${expense.text}: $${expense.amount}</span>
                            <span class="delete" data-id="${index}">X</span>`;
            expenseList.appendChild(li);
        });
        
        // Save expenses
        localStorage.setItem('expenses', JSON.stringify(expenses));
        
        // Update total
        const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
        totalDiv.textContent = `Total: $${total}`;
    }
    
    renderExpenses();
    
    expenseForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const text = document.getElementById('expense').value;
        const amount = parseFloat(document.getElementById('amount').value);
        
        if(text.trim() && amount) {
            const expense = { text, amount };
            expenses.push(expense);
            renderExpenses();
            expenseForm.reset();
        } else {
            alert('Please enter valid text and amount');
        }
    });
    
    expenseList.addEventListener('click', function(e) {
        if(e.target.classList.contains('delete')) {
            const index = e.target.dataset.id;
            expenses.splice(index, 1);
            renderExpenses();
        }
    });
});
