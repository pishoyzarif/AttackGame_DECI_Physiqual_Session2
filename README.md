# Game Attack

This is a small JavaScript project I made to practice working with classes, objects, and asynchronous functions.

The HTML page loads `code.js`, where I created a `Bank` class to represent a simple bank account.

## What it does

The `Bank` class stores the account holder's name, age, balance, and address. It also has a few methods for working with the account:

- `accountInfo()` prints the account name and current balance.
- `deposit(amount)` adds money to the balance after a short delay and returns a Promise.
- `addAmount(amount)` adds an amount directly and returns the new balance.
- `OuterbalanceCompare()` returns an async function that checks whether the account has enough money for an amount.
- `withdraw(amount)` subtracts money from the balance when enough funds are available.

The address is expected to be an object containing `city`, `street`, `buildingNumber`, and `apartmentNumber`.

## Files

```text
project-folder/
├── index.html
├── code.js
└── README.md
```

## How to run

1. Keep `index.html` and `code.js` in the same folder.
2. Open `index.html` in your browser.
3. Open the browser developer tools and go to the Console to test the class.

The current HTML file only loads the JavaScript file. It does not create a bank account or display an interface, so you need to create a `Bank` object and call its methods to see output.

For example, you can add this at the end of `code.js`:

```javascript
const account = new Bank("Test User", 20, 500, {
    city: "Alexandria",
    street: "Main Street",
    buildingNumber: 10,
    apartmentNumber: 5
});

account.accountInfo();

account.deposit(100)
    .then(message => console.log(message))
    .catch(error => console.log(error));
```

## Built with

- HTML
- JavaScript

---

**Project by Pishoy Zarif**
