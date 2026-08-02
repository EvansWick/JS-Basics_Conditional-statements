let isStudent = false, hasPaid = false, isMentor = false;

isStudent = confirm('Ви студент?');
if(isStudent) hasPaid = confirm('Ви сплатили за курс?');
else {isMentor = confirm('Ви ментор?');}

if(hasPaid && isStudent) {

const pib = prompt('Введіть ваш ПІБ');
const speciality = prompt('Введіть вашу спеціальність');
const course = Number(prompt('Введіть ваш курс'));
const middleBal = Number(prompt('Введіть ваш середній бал за цей семестр'));

console.log(` ПІБ: ${pib}\n Спеціальність: "${speciality}"\n Курс: ${course}\n Середній бал: ${middleBal}`);
}
else if(isMentor) {
    console.log('У вас багато роботи!');
}
else {console.log('Спочатку потрібно сплатити за курс');}