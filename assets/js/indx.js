let isSuccess = false;

const discount500 = 3;
const discount800 = 5;

do {
    const tovarName = prompt('Enter tovar name:');
    const tovarCount = Number(prompt('Enter tovar count:'));
    const tovarPrice = Number(prompt('Enter tovar price:'));

    if(Number.isNaN(tovarCount) || Number.isNaN(tovarPrice)) {
        console.log("Sorry, you entered invalid data");
    }
    else {
        let discount = 0, discountInPercent=null;
        let totalSum = tovarPrice*tovarCount;
        if(totalSum >= 500 && totalSum < 800) {
            discountInPercent = discount500;
            discount = totalSum/100 * discount500;
        } else if(totalSum >= 800) {
            discountInPercent = discount800;
            discount = totalSum/100 * discount800;
        } 

        console.log(`Price of ${tovarCount} "${tovarName}" is ${totalSum}$, but you have a
            discount ${discountInPercent}% (${discount}$), so your sum for paying is: ${totalSum-discount}$`);
        isSuccess=true;
    }
} while(!isSuccess)
