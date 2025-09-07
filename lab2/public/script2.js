function showSection(sectionId, loadFunction) {
    document.getElementById('sections-container').style.display = 'block';
    document.querySelectorAll('.section').forEach(section => section.style.display = 'none');
    document.getElementById(sectionId).style.display = 'block';

    document.querySelectorAll('.menu button').forEach(button => button.classList.remove('active'));
    document.getElementById(`tab-${sectionId}`).classList.add('active');

    if (loadFunction) loadFunction();
}

function toggleForm(formId) {
    const form = document.getElementById(formId);
    form.style.display = form.style.display === 'flex' ? 'none' : 'flex';
    
    // Если открывается форма отзыва, загружаем данные в выпадающие списки
    if (formId === 'review-form' || formId === 'edit-review-form') {
        loadClientsToSelect(formId === 'review-form' ? 'clientCode' : 'edit-clientCode');
        loadServicesToSelect(formId === 'review-form' ? 'serviceCode' : 'edit-serviceCode');
    }
}
function editClientPrompt(clientId) {
    const form = document.getElementById("edit-client-form");
    form.style.display = "flex";

    fetch(`${API_URL}/clients/${clientId}`)
        .then(response => response.json())
        .then(client => {
            document.getElementById("edit-client-id").value = client.Код; // Заполняем ID
            document.getElementById("edit-lastname").value = client.Фамилия;
            document.getElementById("edit-firstname").value = client.Имя;
            document.getElementById("edit-phone").value = client.Телефон;
        })
        .catch(error => {
            alert("Ошибка загрузки данных клиента");
        });
}
function editServicePrompt(serviceId) {
    const form = document.getElementById("edit-service-form");
    form.style.display = "flex";

    fetch(`${API_URL}/services/${serviceId}`)
        .then(response => response.json())
        .then(service => {
            document.getElementById("edit-service-id").value = service.Код; // Заполняем ID
            document.getElementById("edit-serviceName").value = service.Название;
            document.getElementById("edit-servicePrice").value = service.Цена;
        })
        .catch(error => {
            alert("Ошибка загрузки данных услуги");
        });
}
function editReviewPrompt(reviewId) {
    const form = document.getElementById("edit-review-form");
    form.style.display = "flex";
    
    // Загружаем списки клиентов и услуг
    loadClientsToSelect("edit-clientCode");
    loadServicesToSelect("edit-serviceCode");

    fetch(`${API_URL}/reviews/${reviewId}`)
        .then(response => response.json())
        .then(review => {
            document.getElementById("edit-review-id").value = review.Код;
            document.getElementById("edit-rating").value = review.Оценка;
            document.getElementById("edit-comment").value = review.Комментарий;
            document.getElementById("edit-clientCode").value = review.КодКлиента;
            document.getElementById("edit-serviceCode").value = review.КодУслуги;
        })
        .catch(error => {
            alert("Ошибка загрузки данных отзыва");
        });
}