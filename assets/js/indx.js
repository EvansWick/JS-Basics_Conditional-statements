    let student = {
        name: "Маслюков Іван Сергійович",
        specialty: "Комп'ютерні науки",
        course: 3,
        averageGrade: 4.8
    };


    student.name = prompt('Введіть ваш ПІБ');
    student.specialty = prompt('Введіть вашу спеціальність');
    student.course = Number(prompt('Введіть ваш курс'));
    student.averageGrade = Number(prompt('Введіть ваш середній бал за цей семестр'));

    const userCardHTML = `
            <h2 class="userPib" title="${student.name}">${student.name}</h2>
            
            <div class="spec userDataElement">
                <p class="pSpec">Спеціальність</p>
                <p class="pSpec">${student.specialty}</p>
            </div>

            <div class="course userDataElement">
                <p class="pCourse">Курс</p>
                <p class="pCourse">${student.course}</p>
            </div>

            <div class="grade userDataElement">
                <p class="pGrade">Середній бал</p>
                <p class="pGrade">${student.averageGrade}</p>
            </div>
    `;

    // console.log(` ПІБ: ${pib}\n Спеціальність: "${speciality}"\n Курс: ${course}\n Середній бал: ${middleBal}`);
    document.getElementById("userData").innerHTML = userCardHTML;