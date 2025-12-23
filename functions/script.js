const Vip = (purchase) => purchase > 20;

function getDiscount (purchase, total) {
    if (Vip(purchase) && total > 1000) {
        return total * 0.10;
    }
    return 0;
}

const getTotalPrice = (discount, total) => total - discount;

function formatPrice (name, price) {
    const fixed = price.toFixed();
    return `${name}, стоимость заказа: ${fixed}₽`;
}

function getUserData() {
    const userName = prompt("Введите ваше имя:") || "Гость";
    const purchase = +prompt("введите количество покупок:") || 0;

    return {userName, purchase};
}

function initDiscountCalculator () {
    const currentTotal = 1500;
    const userData = getUserData();
    const discount = getDiscount(userData.purchase, currentTotal);
    const total = getTotalPrice(discount, currentTotal);
    const result = formatPrice(userData.userName, total);

    return result;
}

const resultPrice = initDiscountCalculator();
console.log(resultPrice)