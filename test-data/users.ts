export const validUser = {
    username: 'standard_user',
    password: 'secret_sauce',
    expectedResult: 'success',
    expectedMessage: ''
};

export const lockedUser = {
    username: 'locked_out_user',
    password: 'secret_sauce',
    expectedResult: 'failure',
    expectedMessage: 'Epic sadface: Sorry, this user has been locked out.'
};

export const invalidUser = {
    username: 'standard_user',
    password: 'wrong_password',
    expectedResult: 'failure',
    expectedMessage: 'Epic sadface: Username and password do not match any user in this service'
};