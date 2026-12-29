function withdraw(balance, amount) {
    if (amount <= 0) {
        return "Enter a valid amount";
    }

    if (amount > balance) {
        return "Insufficient balance";
    }

    return balance - amount;
}