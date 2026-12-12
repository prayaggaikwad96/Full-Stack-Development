def is_prime(num: int) -> bool:
    if num <= 1:
        return False
    for i in range(2, int(num**0.5) + 1):
        if num % i == 0:
            return False
    return True


def print_primes(limit: int) -> None:
    primes = [str(number) for number in range(2, limit + 1) if is_prime(number)]
    if primes:
        print(" ".join(primes))


if __name__ == "__main__":
    print_primes(50)