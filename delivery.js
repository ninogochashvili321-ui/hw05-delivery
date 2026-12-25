
// delivery.js - გამოთვალე მიტანის საფასური შეკვეთის ჯამის,
// შეკვეთის მანძილის და წევრობის სტატუსის მიხედვით
// Rules: მიტანა უფასოა წევრებისთვის ან 50-იანი და მეტი შეკვეთისთვის
// სხვა შემთხვევაში მიტანის საფასურია 3 + 0.5 თითო კილომეტრზე

// data
let orderTotal = 42;
let distanceKm = 6;
let isMember = false;

// calculation
let deliveryFee;

// decision
if (isMember === true || orderTotal >= 50) {
    deliveryFee = 0;
} else {
    deliveryFee = 3 + 0.5 * distanceKm;
}

// result
let message;

if (deliveryFee === 0) {
    message = `უფასო მიწოდება`;
} else {
    message = `მიწოდება ${deliveryFee} ლარი.`;
}

console.log("საწყისი შემთხვევა:");
console.log(message);

// ტესტი 1 - წევრი
orderTotal = 30;
distanceKm = 5;
isMember = true;

if (isMember === true || orderTotal >= 50) {
    deliveryFee = 0;
} else {
    deliveryFee = 3 + 0.5 * distanceKm;
}

if (deliveryFee === 0) {
    message = `უფასო მიწოდება`;
} else {
    message = `მიწოდება ${deliveryFee} ლარი.`;
}

console.log("ტესტი 1 - წევრი:");
console.log(message);

// ტესტი 2 - დიდი შეკვეთა
orderTotal = 65;
distanceKm = 8;
isMember = false;

if (isMember === true || orderTotal >= 50) {
    deliveryFee = 0;
} else {
    deliveryFee = 3 + 0.5 * distanceKm;
}

if (deliveryFee === 0) {
    message = `უფასო მიწოდება`;
} else {
    message = `მიწოდება ${deliveryFee} ლარი.`;
}

console.log("ტესტი 2 - დიდი შეკვეთა:");
console.log(message);

// ტესტი 3 - პატარა შეკვეთა შორს
orderTotal = 20;
distanceKm = 10;
isMember = false;

if (isMember === true || orderTotal >= 50) {
    deliveryFee = 0;
} else {
    deliveryFee = 3 + 0.5 * distanceKm;
}

if (deliveryFee === 0) {
    message = `უფასო მიწოდება`;
} else {
    message = `მიწოდება ${deliveryFee} ლარი.`;
}

console.log("ტესტი 3 - პატარა შეკვეთა შორს:");
console.log(message);
