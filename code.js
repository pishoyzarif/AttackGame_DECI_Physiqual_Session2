class Bank {
    constructor(name, age, balance, address) {

        if (typeof name !== "string" || name.trim() === "") {
            throw new Error("Name must be a valid string.");
        }

        if (!Number.isInteger(age) || age < 0) {
            throw new Error("Age must be a valid non-negative number.");
        }

        if (typeof balance !== "number" ||
            !Number.isFinite(balance) ||
            balance < 0) {
            throw new Error("Balance must be a valid non-negative number.");
        }

        const requiredFields = [
            "city",
            "street",
            "buildingNumber",
            "apartmentNumber"
        ];

        if (
            typeof address !== "object" ||
            address === null ||
            Array.isArray(address) ||
            requiredFields.some(field =>
                !Object.prototype.hasOwnProperty.call(address, field)
            )
        ) {
            throw new Error(
                "Address must contain: city, street, buildingNumber, apartmentNumber."
            );
        }

        this.name = name;
        this.age = age;
        this.balance = balance;
        this.address = address;
    }

    // Validate amounts
    isValidAmount(amount) {
        return typeof amount === "number" &&
            Number.isFinite(amount) &&
            amount > 0;
    }

    // Account Information
    accountInfo() {
        console.log(this.name, this.balance);

        return {
            name: this.name,
            balance: this.balance
        };
    }

    // Deposit Money
    deposit(amount) {
        return new Promise((resolve, reject) => {

            if (!this.isValidAmount(amount)) {
                reject(new Error("Amount must be greater than 0."));
                return;
            }

            setTimeout(() => {

                const newBalance = this.balance + amount;

                if (!Number.isFinite(newBalance)) {
                    reject(new Error("Invalid deposit amount."));
                    return;
                }

                this.balance = newBalance;

                resolve(`Successfully deposited $${amount}`);
            }, 1000);
        });
    }

    // Add Amount
    addAmount(amount) {

        if (!this.isValidAmount(amount)) {
            return "Amount must be greater than 0.";
        }

        const newBalance = this.balance + amount;

        if (!Number.isFinite(newBalance)) {
            return "Invalid amount.";
        }

        this.balance = newBalance;

        return `New balance: $${this.balance}`;
    }

    // Compare Balance and Withdraw
    OuterbalanceCompare() {

        return async (amount) => {

            if (!this.isValidAmount(amount)) {
                throw new Error("Amount must be greater than 0.");
            }

            await new Promise(resolve => setTimeout(resolve, 1000));

            if (amount > this.balance) {
                throw new Error("Not enough money in your account.");
            }

            return this.withdraw(amount);
        };
    }

    // Withdraw Money
    withdraw(amount) {

        if (!this.isValidAmount(amount)) {
            const message = "Amount must be greater than 0.";
            console.error(message);
            return message;
        }

        if (amount > this.balance) {
            const message = "You don't have enough money.";
            console.error(message);
            return message;
        }

        this.balance -= amount;

        const message = `Withdrawal successful. New balance: $${this.balance}`;

        console.log(message);

        return message;
    }
}
