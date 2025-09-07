const API_URL = "http://localhost:3000";

//клиенты
async function getClients() {
    const response = await fetch(`${API_URL}/clients`);
    const clients = await response.json();
    const list = document.getElementById("clients-list");
    list.innerHTML = "";

    // Создаем таблицу
    const table = document.createElement("table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>Код</th>
                <th>Фамилия</th>
                <th>Имя</th>
                <th>Телефон</th>
                <th> </th>
            </tr>
        </thead>
        <tbody>
            ${clients.map(client => `
                <tr>
                    <td>${client.Код}</td>
                    <td>${client.Фамилия}</td>
                    <td>${client.Имя}</td>
                    <td>${client.Телефон}</td>
                    <td>
                        <button onclick="editClientPrompt(${client.Код})">Изменить</button>
                        <button onclick="deleteClient(${client.Код})">Удалить</button>
                    </td>
                </tr>
            `).join("")}
        </tbody>
    `;

    list.appendChild(table); // Добавляем таблицу в контейнер
}
async function addClient() {
    const lastname = document.getElementById("lastname").value;
    const firstname = document.getElementById("firstname").value;
    const phone = document.getElementById("phone").value;

    // Проверка, что все поля заполнены
    if (!lastname || !firstname || !phone) {
        alert("Заполните все поля!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/clients`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Фамилия: lastname, Имя: firstname, Телефон: phone }),
        });

        if (response.ok) {
            alert("Клиент добавлен!");

            // Очищаем поля ввода
            document.getElementById("lastname").value = "";
            document.getElementById("firstname").value = "";
            document.getElementById("phone").value = "";

            // Скрываем форму
            const form = document.getElementById("client-form");
            form.style.display = "none";

            // Обновляем список клиентов
            getClients();
        } else {
            alert("Ошибка добавления клиента");
        }
    } catch (error) {
        alert("Ошибка добавления клиента");
    }
}
async function updateClient() {
    const id = document.getElementById("edit-client-id").value;
    const lastname = document.getElementById("edit-lastname").value;
    const firstname = document.getElementById("edit-firstname").value;
    const phone = document.getElementById("edit-phone").value;

    if (!id) {
        alert("Ошибка: ID клиента не указан.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/clients/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Фамилия: lastname, Имя: firstname, Телефон: phone }),
        });

        if (response.ok) {
            alert("Клиент обновлен!");
            getClients(); // Обновляем список клиентов
            document.getElementById("edit-client-form").style.display = "none"; // Скрываем форму
        } else {
            alert("Ошибка обновления клиента");
        }
    } catch (error) {
        alert("Ошибка обновления клиента");
    }
}
async function deleteClient(clientId) {
    if (!confirm("Вы уверены, что хотите удалить этого клиента?")) return;

    try {
        const response = await fetch(`${API_URL}/clients/${clientId}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
        });

        const result = await response.json(); // Парсим ответ сервера

        if (response.ok) {
            alert(result.message); // "Клиент удален"
            getClients(); // Обновляем список клиентов
        } else {
            // Если сервер вернул ошибку, выводим сообщение
            alert(result.error || "Ошибка при удалении клиента");
        }
    } catch (error) {
        alert("Ошибка при удалении клиента");
    }
}

//услуги
/*async function getServices() {
    const response = await fetch(`${API_URL}/services`);
    const services = await response.json();
    const list = document.getElementById("services-list");
    list.innerHTML = "";

    // Создаем таблицу
    const table = document.createElement("table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>Код</th>
                <th>Название</th>
                <th>Цена</th>
                <th> </th>
            </tr>
        </thead>
        <tbody>
            ${services.map(service => `
                <tr>
                    <td>${service.Код}</td>
                    <td>${service.Название}</td>
                    <td>${service.Цена}</td>
                    <td>
                        <button onclick="editServicePrompt(${service.Код})">Изменить</button>
                        <button onclick="deleteService(${service.Код})">Удалить</button>
                    </td>
                </tr>
            `).join("")}
        </tbody>
    `;

    list.appendChild(table); // Добавляем таблицу в контейнер
}*/
async function addService() {
    const serviceName = document.getElementById("serviceName").value;
    const servicePrice = document.getElementById("servicePrice").value;

    if (!serviceName || !servicePrice) {
        alert("Заполните все поля!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/services`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Название: serviceName, Цена: servicePrice }),
        });

        if (response.ok) {
            alert("Услуга добавлена!");

            // Очищаем поля ввода
            document.getElementById("serviceName").value = "";
            document.getElementById("servicePrice").value = "";

            // Скрываем форму
            const form = document.getElementById("service-form");
            form.style.display = "none";

            // Обновляем список услуг
            getServices();
        } else {
            alert("Ошибка добавления услуги");
        }
    } catch (error) {
        alert("Ошибка добавления услуги");
    }
}
async function updateService() {
    const id = document.getElementById("edit-service-id").value;
    const serviceName = document.getElementById("edit-serviceName").value;
    const servicePrice = document.getElementById("edit-servicePrice").value;

    if (!id) {
        alert("Ошибка: ID услуги не указан.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/services/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Название: serviceName, Цена: servicePrice }),
        });

        if (response.ok) {
            alert("Услуга обновлена!");
            getServices(); // Обновляем список услуг
            document.getElementById("edit-service-form").style.display = "none"; // Скрываем форму
        } else {
            alert("Ошибка обновления услуги");
        }
    } catch (error) {
        alert("Ошибка обновления услуги");
    }
}
async function deleteService(serviceId) {
    if (!confirm("Вы уверены, что хотите удалить эту услугу?")) return;

    try {
        const response = await fetch(`${API_URL}/services/${serviceId}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
        });

        const result = await response.json(); // Парсим ответ сервера

        if (response.ok) {
            alert(result.message); // "Услуга удалена"
            getServices(); // Обновляем список услуг
        } else {
            // Если сервер вернул ошибку, выводим сообщение
            alert(result.error || "Ошибка при удалении услуги");
        }
    } catch (error) {
        alert("Ошибка при удалении услуги");
    }
}
//отзывы

/*async function getReviews() {
    const response = await fetch(`${API_URL}/reviews`);
    const reviews = await response.json();
    const list = document.getElementById("reviews-list");
    list.innerHTML = "";

    // Создаем таблицу
    const table = document.createElement("table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>Код</th>
                <th>Оценка</th>
                <th>Комментарий</th>
                <th>Код клиента</th>
                <th>Код услуги</th>
                <th> </th>
            </tr>
        </thead>
        <tbody>
            ${reviews.map(review => `
                <tr>
                    <td>${review.Код}</td>
                    <td>${review.Оценка}</td>
                    <td>${review.Комментарий}</td>
                    <td>${review.КодКлиента}</td>
                    <td>${review.КодУслуги}</td>
                    <td>
                        <button onclick="editReviewPrompt(${review.Код})">Изменить</button>
                        <button onclick="deleteReview(${review.Код})">Удалить</button>
                    </td>
                </tr>
            `).join("")}
        </tbody>
    `;

    list.appendChild(table); // Добавляем таблицу в контейнер
}*/
async function getReviews() {
    const response = await fetch(`${API_URL}/reviews`);
    const reviews = await response.json();
    const list = document.getElementById("reviews-list");
    list.innerHTML = "";

    // Создаем таблицу
    const table = document.createElement("table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>Оценка</th>
                <th>Комментарий</th>
                <th>Клиент</th>
                <th>Услуга</th>
                <th> </th>
            </tr>
        </thead>
        <tbody>
            ${reviews.map(review => `
                <tr>
                    <td>${review.Оценка}</td>
                    <td>${review.Комментарий}</td>
                    <td onclick="getClientInfo(${review.КодКлиента})" style="cursor: pointer; color: blue; text-decoration: underline;">
                        ${review.Client ? `${review.Client.Фамилия} ${review.Client.Имя}` : 'Не указано'}
                    </td>
                    <td>${review.Service ? review.Service.Название : 'Не указано'}</td>
                    <td>
                        <button onclick="editReviewPrompt(${review.Код})">Изменить</button>
                        <button onclick="deleteReview(${review.Код})">Удалить</button>
                    </td>
                </tr>
            `).join("")}
        </tbody>
    `;

    list.appendChild(table); // Добавляем таблицу в контейнер
}
async function addReview() {
    const rating = document.getElementById("rating").value;
    const comment = document.getElementById("comment").value;
    const clientCode = document.getElementById("clientCode").value;
    const serviceCode = document.getElementById("serviceCode").value;

    // Валидация
    if (!rating || !comment || !clientCode || !serviceCode) {
        alert("Заполните все поля!");
        return;
    }

    // Преобразуем rating в число
    const ratingNumber = parseFloat(rating);
    if (isNaN(ratingNumber)) {
        alert("Оценка должна быть числом!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/reviews`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                Оценка: ratingNumber,
                Комментарий: comment,
                КодКлиента: parseInt(clientCode),
                КодУслуги: parseInt(serviceCode)
            }),
        });

        const result = await response.json(); // Читаем ответ сервера

        if (!response.ok) {
            // Если сервер вернул ошибку, показываем её сообщение
            throw new Error(result.message || "Ошибка добавления отзыва");
        }

        alert("Отзыв успешно добавлен!");
        
        // Очищаем форму
        document.getElementById("rating").value = "";
        document.getElementById("comment").value = "";
        document.getElementById("clientCode").value = "";
        document.getElementById("serviceCode").value = "";

        // Скрываем форму
        document.getElementById("review-form").style.display = "none";

        // Обновляем список отзывов
        getReviews();
    } catch (error) {
        console.error("Ошибка:", error);
        alert(error.message || "Произошла ошибка при добавлении отзыва");
    }
}
async function updateReview() {
    const id = document.getElementById("edit-review-id").value;
    const rating = document.getElementById("edit-rating").value;
    const comment = document.getElementById("edit-comment").value;
    const clientCode = document.getElementById("edit-clientCode").value;
    const serviceCode = document.getElementById("edit-serviceCode").value;

    if (!id) {
        alert("Ошибка: ID отзыва не указан.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/reviews/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Оценка: rating, Комментарий: comment, КодКлиента: clientCode, КодУслуги: serviceCode }),
        });

        if (response.ok) {
            alert("Отзыв обновлен!");
            getReviews(); // Обновляем список отзывов
            document.getElementById("edit-review-form").style.display = "none"; // Скрываем форму
        } else {
            alert("Ошибка обновления отзыва");
        }
    } catch (error) {
        alert("Ошибка обновления отзыва");
    }
}
async function deleteReview(reviewId) {
    if (!confirm("Вы уверены, что хотите удалить этот отзыв?")) return;

    try {
        const response = await fetch(`${API_URL}/reviews/${reviewId}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
        });

        if (response.ok) {
            alert("Отзыв удален!");
            getReviews(); // Обновляем список отзывов
        } else {
            alert("Ошибка при удалении отзыва");
        }
    } catch (error) {
        alert("Ошибка при удалении отзыва");
    }
}

async function getClientReviews(clientId) {
    const list = document.getElementById("client-reviews-list");
    list.innerHTML = ""; // Очищаем контейнер перед загрузкой новых отзывов

    try {
        const response = await fetch(`${API_URL}/reviews?clientId=${clientId}`);
        const reviews = await response.json();

        if (reviews.length > 0) {
            const table = document.createElement("table");
            table.innerHTML = `
                <thead>
                    <tr>
                        <th>Оценка</th>
                        <th>Комментарий</th>
                        <th>Услуга</th>
                    </tr>
                </thead>
                <tbody>
                    ${reviews.map(review => `
                        <tr>
                            <td>${review.Оценка}</td>
                            <td>${review.Комментарий}</td>
                            <td>${review.Service ? review.Service.Название : 'Не указано'}</td>
                        </tr>
                    `).join("")}
                </tbody>
            `;
            list.appendChild(table);
        } else {
            list.innerHTML = "<p>Нет отзывов для этого клиента.</p>";
        }
    } catch (error) {
        console.error("Ошибка при получении отзывов:", error);
        list.innerHTML = "<p>Ошибка при загрузке отзывов.</p>";
    }
}
async function getClients() {
    const response = await fetch(`${API_URL}/clients`);
    const clients = await response.json();
    const list = document.getElementById("clients-list");
    list.innerHTML = "";

    const table = document.createElement("table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>Код</th>
                <th>Фамилия</th>
                <th>Имя</th>
                <th>Телефон</th>
                <th> </th>
            </tr>
        </thead>
        <tbody>
            ${clients.map(client => `
                <tr onclick="loadClientReviews(${client.Код})" style="cursor: pointer;">
                    <td>${client.Код}</td>
                    <td>${client.Фамилия}</td>
                    <td>${client.Имя}</td>
                    <td>${client.Телефон}</td>
                    <td>
                        <button onclick="event.stopPropagation(); editClientPrompt(${client.Код})">Изменить</button>
                        <button onclick="event.stopPropagation(); deleteClient(${client.Код})">Удалить</button>
                    </td>
                </tr>
            `).join("")}
        </tbody>
    `;

    list.appendChild(table);
}

// Новая функция для загрузки отзывов клиента
async function loadClientReviews(clientId) {
    // Очищаем контейнер с отзывами перед загрузкой новых
    const list = document.getElementById("client-reviews-list");
    list.innerHTML = "";

    // Загружаем отзывы для выбранного клиента
    await getClientReviews(clientId);
}


async function getServiceReviews(serviceId) {
    const list = document.getElementById("service-reviews-list");
    list.innerHTML = ""; // Очищаем контейнер перед загрузкой новых отзывов

    try {
        // Загружаем отзывы только для указанной услуги
        const response = await fetch(`${API_URL}/reviews?serviceId=${serviceId}`);
        const reviews = await response.json();

        if (reviews.length > 0) {
            const table = document.createElement("table");
            table.innerHTML = `
                <thead>
                    <tr>
                        <th>Оценка</th>
                        <th>Комментарий</th>
                        <th>Клиент</th>
                    </tr>
                </thead>
                <tbody>
                    ${reviews.map(review => `
                        <tr>
                            <td>${review.Оценка}</td>
                            <td>${review.Комментарий}</td>
                            <td>${review.Client ? `${review.Client.Фамилия} ${review.Client.Имя}` : 'Не указано'}</td>
                        </tr>
                    `).join("")}
                </tbody>
            `;
            list.appendChild(table);
        } else {
            list.innerHTML = "<p>Нет отзывов для этой услуги.</p>";
        }
    } catch (error) {
        console.error("Ошибка при получении отзывов:", error);
        list.innerHTML = "<p>Ошибка при загрузке отзывов.</p>";
    }
}
async function loadServiceReviews(serviceId) {
    // Очищаем контейнер с отзывами перед загрузкой новых
    const list = document.getElementById("service-reviews-list");
    list.innerHTML = "";

    // Загружаем отзывы для выбранной услуги
    await getServiceReviews(serviceId);
}


async function getServices() {
    const response = await fetch(`${API_URL}/services`);
    const services = await response.json();
    const list = document.getElementById("services-list");
    list.innerHTML = "";

    const table = document.createElement("table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>Код</th>
                <th>Название</th>
                <th>Цена</th>
                <th> </th>
            </tr>
        </thead>
        <tbody>
            ${services.map(service => `
                <tr onclick="loadServiceReviews(${service.Код})" style="cursor: pointer;">
                    <td>${service.Код}</td>
                    <td>${service.Название}</td>
                    <td>${service.Цена}</td>
                    <td>
                        <button onclick="event.stopPropagation(); editServicePrompt(${service.Код})">Изменить</button>
                        <button onclick="event.stopPropagation(); deleteService(${service.Код})">Удалить</button>
                    </td>
                </tr>
            `).join("")}
        </tbody>
    `;

    list.appendChild(table);
}

async function getClientInfo(clientId) {
    try {
        const response = await fetch(`${API_URL}/clients/${clientId}`);
        const client = await response.json();

        if (client) {
            const clientInfoContainer = document.getElementById("client-info");
            clientInfoContainer.innerHTML = `
                <h3>Информация о клиенте</h3>
                <p><strong>Фамилия:</strong> ${client.Фамилия}</p>
                <p><strong>Имя:</strong> ${client.Имя}</p>
                <p><strong>Телефон:</strong> ${client.Телефон}</p>
            `;
        } else {
            alert("Клиент не найден");
        }
    } catch (error) {
        console.error("Ошибка при получении информации о клиенте:", error);
        alert("Ошибка при загрузке информации о клиенте");
    }
}

// В script.js добавьте:

async function getRecordTypes() {
    const response = await fetch(`${API_URL}/record-types`);
    return await response.json();
  }
  
  async function showRecordType(recordTypeId) {
    // Получаем тип записи и его поля
    const [recordType, fields] = await Promise.all([
      fetch(`${API_URL}/record-types/${recordTypeId}`).then(r => r.json()),
      fetch(`${API_URL}/record-fields/${recordTypeId}`).then(r => r.json())
    ]);
    
    // Создаем форму для добавления новой записи
    const formHtml = fields.map(field => `
      <div class="form-group">
        <label>${field.name} (${field.field_type})</label>
        <input type="${getInputType(field.field_type)}" 
               id="field-${field.id}" 
               data-field-id="${field.id}">
      </div>
    `).join('');
    
    // Показываем список существующих записей
    const records = await fetch(`${API_URL}/records/${recordTypeId}`).then(r => r.json());
    const recordsHtml = Object.entries(records).map(([objectId, values]) => `
      <div class="record">
        <h3>Запись #${objectId}</h3>
        ${values.map(v => `
          <p><strong>${v.RecordField.name}:</strong> ${v.value}</p>
        `).join('')}
        <button onclick="editRecord(${recordTypeId}, ${objectId})">Изменить</button>
        <button onclick="deleteRecord(${recordTypeId}, ${objectId})">Удалить</button>
      </div>
    `).join('');
    
    // Вставляем в DOM
    document.getElementById('dynamic-content').innerHTML = `
      <h2>${recordType.name}</h2>
      <div class="record-form">${formHtml}</div>
      <button onclick="saveRecord(${recordTypeId})">Сохранить</button>
      <div class="records-list">${recordsHtml}</div>
    `;
  }
  
  function getInputType(fieldType) {
    const types = {
      'string': 'text',
      'number': 'number',
      'date': 'date',
      'boolean': 'checkbox'
    };
    return types[fieldType] || 'text';
  }

  // Функция для загрузки клиентов в выпадающий список
async function loadClientsToSelect(selectId) {
    const response = await fetch(`${API_URL}/clients`);
    const clients = await response.json();
    const select = document.getElementById(selectId);
    
    // Очищаем список, оставляя только первый пустой вариант
    select.innerHTML = '<option value="">Выберите клиента</option>';
    
    // Добавляем клиентов в список
    clients.forEach(client => {
        const option = document.createElement('option');
        option.value = client.Код;
        option.textContent = `${client.Фамилия} ${client.Имя}`;
        select.appendChild(option);
    });
}

// Функция для загрузки услуг в выпадающий список
async function loadServicesToSelect(selectId) {
    const response = await fetch(`${API_URL}/services`);
    const services = await response.json();
    const select = document.getElementById(selectId);
    
    // Очищаем список, оставляя только первый пустой вариант
    select.innerHTML = '<option value="">Выберите услугу</option>';
    
    // Добавляем услуги в список
    services.forEach(service => {
        const option = document.createElement('option');
        option.value = service.Код;
        option.textContent = `${service.Название} (${service.Цена} руб.)`;
        select.appendChild(option);
    });
}