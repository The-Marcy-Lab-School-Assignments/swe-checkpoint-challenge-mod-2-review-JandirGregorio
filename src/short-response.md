# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. A `House` class and a `Room` class have a **composition** relationship because a `House` has `Room`s, but a `House` is not a type of `Room`.
2. A `Bicycle` class and a `Vehicle` class have an **inheritance** relationship because a `Bicycle` is a type of `Vehicle`. They share common properties and methods.
3. A `School` class and a `Teacher` class have a **composition** relationship because a `School` has `Teacher`s, but a `School` is not a type of `Teacher`.
4. A `Penguin` class and a `Bird` class have an **inheritance** relationship because a `Penguin` is a type of `Bird`. They have common properties.
5. An `Order` class and an `OrderItem` class have a **composition** relationship because an `Order` has `OrderItem`s. They don't have common properties or methods.
6. A `CheckingAccount` class and a `BankAccount` class have a **inheritance** relationship because a `CheckingAccount` is a type of `BankAccount`.

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) The purpose of making a variable private is for **encapsulation** and **data protection**. This enables code predictability and maintainability, as it prevents unexpected changes in the object's state and ensures that the program runs as intended.

b) This design makes sense because this data could be modified outside of the class. If the private data fields were to be modified, the program would run into bugs and unexpected outputs, as there are methods that depend on them (e.g., `addBook(book`).

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: "withdrawal", amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000; // Uh oh! Anyone can modify the balance directly
account.transactions = []; // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:

- Private properties where appropriate
- Getter methods to access private data
- Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) The properties that should be private are `balance` and `transactions`. As demonstrated in the example, this data can be modified outside of the class and in this case it causes security issues for both the bank and the bank account owner.

b)

```js
class BankAccount {
  // Private fields
  #balance;
  #transactions;
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  deposit(amount) {
    this.#balance += amount;
    this.transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    if (amount < this.#balance) {
      console.log("Insuficient funds.");
      return;
    }
    this.#balance -= amount;
    this.transactions.push({ type: "withdrawal", amount });
  }
}
```

c) The logic problem was that there was no guard clause preventing the user from withdrawing more than their current balance. If the guard clause weren't there, it would mean that the bank owner could withdraw as much as they wanted.
