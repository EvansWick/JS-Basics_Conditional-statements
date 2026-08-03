let isEnough = false;


let orderPrice = 0, orderNumber = 1;

do {
    // isEnough = false;
    let order = `\tЗамовленяя N${orderNumber}\n======================\n`;
    let orderItem = Number(prompt(`Оберіть що б хотіли замовити:\n================\n
    - 1 — Чай (30 грн)\n
    - 2 — Кава (50 грн)\n
    - 3 — Сік (40 грн)\n
    - 4 — Вода (10 грн)`));

    if(!(orderItem == 0) ) { // Number(null) = 0
        switch(orderItem) {
            case 1 : 
            orderPrice+=30;
            order += 'Напій: Чай\nДо сплати: 30 грн';
            break;

            case 2 : 
            orderPrice+=50;
            order += 'Напій: Кава\nДо сплати: 50 грн';
            break;

            case 3 : 
            orderPrice+=40;
            order += 'Напій: Сік\nДо сплати: 40 грн';
            break;

            case 4 : 
            orderPrice+=10;
            order += 'Напій: Вода\nДо сплати: 10 грн';
            break;

            default: 
            isEnough = confirm('Бажаєте нічого не замовляти?');
            order += 'Замовлення скасоване!';
            break;
        }

        if(!isEnough)  {
            console.log(order);
            isEnough = !confirm('Бажаєте ще чогось?');
        }   
        orderNumber++;
        
    }
    else {
        isEnough = confirm('Бажаєте нічого не замовляти?');
    }

}while(!isEnough)
    console.log(`Всього до сплати ${orderPrice}`);
