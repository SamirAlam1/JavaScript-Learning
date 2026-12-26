const accountId = 123456
let accountEmail = "workour444@gmail.com"
var accountPassword = "12345"
accountCity = "Bihar" // This will create a global variable if not declared with var, let, or const
let accountState;

// accountId = 2  // not allowed

/*
Prefer not to use var, use let and const instead.
Because of issue in block scope and functional scope
*/



accountEmail = "sa@sa.com"
accountPassword = "54321"
accountCity = "Delhi"

console.log(accountId);

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])