let isSuccess = false;

do {
    const tovarName = prompt('Enter tovar name:');
    const tovarCount = Number(prompt('Enter tovar count:'));
    const tovarPrice = Number(prompt('Enter tovar price:'));

    if(Number.isNaN(tovarCount) || Number.isNaN(tovarPrice)) {
        console.log("Sorry, you entered invalid data");
    }
    else {
        console.log(`Price of ${tovarCount} "${tovarName}" is ${tovarCount*tovarPrice}$`);
        isSuccess=true;
    }
} while(!isSuccess)
