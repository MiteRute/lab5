document.addEventListener('DOMContentLoaded', function () {
    function getCookie(name) {
        var pairs = document.cookie.split(';');
        for (var i = 0; i < pairs.length; i++) {
            var part = pairs[i].trim();
            if (part.indexOf(name + '=') === 0) {
                return part.substring(name.length + 1);
            }
        }
        return null;
    }

    function deleteCookie(name) {
        document.cookie = name + '=; max-age=0; path=/';
    }

    var tableKeys = ['block1', 'block2', 'block3', 'block4', 'block5', 'block6', 'block7'];
    for (var k = 0; k < tableKeys.length; k++) {
        localStorage.removeItem('table_' + tableKeys[k]);
    }

    // 1. Поміняти місцями тексти блоків 1 та 4
    var block1 = document.getElementById('block1');
    var block4 = document.getElementById('block4');

    if (block1 && block4) {
        var tempText = block1.innerHTML;
        block1.innerHTML = block4.innerHTML;
        block4.innerHTML = tempText;
    }

    // 2. Функція для площі кола + вивід у кінці контенту блоку 5

    function circleArea(r) {
        return Math.PI * r * r;
    }

    var radius = 5;
    var area = circleArea(radius);

    var block5 = document.getElementById('block5');
    if (block5) {
        var areaText = document.createElement('p');
        areaText.textContent = 'Площа кола з радіусом ' + radius +
            ' дорівнює ' + area.toFixed(2);
        block5.appendChild(areaText);
    }

    // 3. Мінімальна цифра в числі + cookies

    var skipMinDigitForm = false;
    var savedMinDigit = getCookie('minDigit');

    if (savedMinDigit !== null) {
        var wantSave = confirm(
            'У cookies збережено мінімальну цифру: ' + savedMinDigit +
            '. Зберегти ці дані?'
        );

        if (wantSave) {
            alert('Cookies залишаються. Щоб ввести нові дані, ' +
                'спочатку видаліть cookies і перезавантажте сторінку.');
            skipMinDigitForm = true;
        } else {
            deleteCookie('minDigit');
            location.reload();
            return;
        }
    }

    if (block5 && !skipMinDigitForm) {
        var form = document.createElement('form');
        form.id = 'minDigitForm';

        var label = document.createElement('label');
        label.textContent = 'Введіть натуральне число: ';
        label.setAttribute('for', 'numberInput');

        var input = document.createElement('input');
        input.type = 'text';
        input.id = 'numberInput';

        var btn = document.createElement('button');
        btn.type = 'submit';
        btn.textContent = 'Знайти мінімальну цифру';

        form.appendChild(label);
        form.appendChild(input);
        form.appendChild(btn);

        block5.appendChild(form);

        form.addEventListener('submit', function (event) {
            event.preventDefault();

            var value = input.value;
            if (!/^\d+$/.test(value)) {
                alert('Будь ласка, введіть натуральне число.');
                return;
            }

            var minDigit = 9;
            for (var i = 0; i < value.length; i++) {
                var d = parseInt(value.charAt(i), 10);
                if (d < minDigit) {
                    minDigit = d;
                }
            }

            alert('Мінімальна цифра: ' + minDigit);
            document.cookie = 'minDigit=' + minDigit +
                '; max-age=86400; path=/';
        });
    }


    // 4. Подія select + колір тексту блоку 6 + localStorage

    var block6 = document.getElementById('block6');

    if (block6) {
        var colorLabel = document.createElement('label');
        colorLabel.textContent = 'Колір тексту блоку 6: ';
        colorLabel.setAttribute('for', 'colorInput');

        var colorInput = document.createElement('input');
        colorInput.type = 'text';
        colorInput.id = 'colorInput';
        colorInput.value = '#000000';

        block6.appendChild(colorLabel);
        block6.appendChild(colorInput);

        var savedColor = localStorage.getItem('block6Color');
        if (savedColor) {
            block6.style.color = savedColor;
            colorInput.value = savedColor;
        }

        function changeBlock6Color() {
            var newColor = colorInput.value;
            if (!newColor) {
                return;
            }
            block6.style.color = newColor;
            localStorage.setItem('block6Color', newColor);
        }

        colorInput.addEventListener('select', function () {
            changeBlock6Color();
        });

        colorInput.addEventListener('change', function () {
            changeBlock6Color();
        });
    }


    // 5. Таблиця в блоці 3 + localStorage

    function createTableFormForBlock3() {
        var block3 = document.getElementById('block3');
        if (!block3) {
            return;
        }

        var oldForm = document.getElementById('tableForm3');
        if (oldForm) {
            return;
        }

        var wrapper = document.createElement('div');
        wrapper.id = 'tableForm3';
        wrapper.className = 'table-form';

        var info = document.createElement('p');
        info.textContent = 'Введіть значення клітинок через кому (наприклад: a,b,c,d):';
        wrapper.appendChild(info);

        var textarea = document.createElement('textarea');
        textarea.rows = 3;
        textarea.cols = 25;
        wrapper.appendChild(textarea);

        var btnCreate = document.createElement('button');
        btnCreate.type = 'button';
        btnCreate.textContent = 'Створити таблицю';
        wrapper.appendChild(btnCreate);

        block3.appendChild(wrapper);

        btnCreate.addEventListener('click', function () {
            var text = textarea.value;
            var parts = text.split(',');
            var cells = [];
            var i;

            for (i = 0; i < parts.length; i++) {
                var value = parts[i].trim();
                if (value !== '') {
                    cells.push(value);
                }
            }

            if (cells.length === 0) {
                alert('Спочатку введіть хоча б одне значення.');
                return;
            }

            localStorage.setItem('table_block3', JSON.stringify(cells));

            var oldTable = block3.querySelector('table');
            if (oldTable) {
                oldTable.parentNode.removeChild(oldTable);
            }

            var table = document.createElement('table');
            table.border = '1';
            table.style.width = '100%';
            table.style.borderCollapse = 'collapse';

            var row1 = document.createElement('tr');
            table.appendChild(row1);

            var row2 = null;
            if (cells.length % 2 === 0) {
                row2 = document.createElement('tr');
                table.appendChild(row2);
            }

            for (i = 0; i < cells.length; i++) {
                var td = document.createElement('td');
                td.textContent = cells[i];
                td.style.padding = '4px';
                td.style.wordBreak = 'break-word';

                if (row2 && i >= cells.length / 2) {
                    row2.appendChild(td);
                } else {
                    row1.appendChild(td);
                }
            }

            block3.appendChild(table);
        });
    }

    var block3 = document.getElementById('block3');
    if (block3) {
        block3.addEventListener('mouseout', function () {
            createTableFormForBlock3();
        });
    }
});

