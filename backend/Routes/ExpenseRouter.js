const { fetchExpenses, addExpenses, deleteExpenses } = require('../controllers/ExpenseController');
const ensureAuthenticated = require('../Middlewares/Auth');

const router = require('express').Router();

//fetch all Expenses of of user based on user_id
router.get('/', ensureAuthenticated ,fetchExpenses );
//add Expenses
router.post('/',ensureAuthenticated ,addExpenses);
//delete Expenses 
router.delete('/:expenseId', ensureAuthenticated ,deleteExpenses);

module.exports = router;