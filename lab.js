applications = [{"id": 1, "name": "Анна Иванова", "status": "новая", "priority": 1, "category": "IT", "date": "2024-01-15", "budget": 15000}, {"id": 2, "name": "Борис Петров", "status": "в работе", "priority": 2, "category": "финансы", "date": "2024-02-10", "budget": 25000}, {"id": 3, "name": "Виктория Сидорова", "status": "одобрена", "priority": 1, "category": "маркетинг", "date": "2024-01-20", "budget": 5000}, {"id": 4, "name": "Григорий Козлов", "status": "отклонена", "priority": 3, "category": "логистика", "date": "2024-03-05", "budget": 80000}, {"id": 5, "name": "Дарья Морозова", "status": "новая", "priority": 2, "category": "HR", "date": "2024-02-28", "budget": 12000}, {"id": 6, "name": "Евгений Волков", "status": "в работе", "priority": 1, "category": "IT", "date": "2024-01-10", "budget": 30000}, {"id": 7, "name": "Жанна Кузнецова", "status": "ожидает", "priority": 2, "category": "финансы", "date": "2024-03-12", "budget": 18000}, {"id": 8, "name": "Захар Новиков", "status": "новая", "priority": 3, "category": "маркетинг", "date": "2024-04-01", "budget": 7000}, {"id": 9, "name": "Инна Лебедева", "status": "одобрена", "priority": 1, "category": "логистика", "date": "2024-02-15", "budget": 45000}, {"id": 10, "name": "Кирилл Соколов", "status": "в работе", "priority": 2, "category": "HR", "date": "2024-03-20", "budget": 20000}, {"id": 11, "name": "Лариса Попова", "status": "новая", "priority": 1, "category": "финансы", "date": "2024-04-05", "budget": 22000}, {"id": 12, "name": "Михаил Васильев", "status": "отклонена", "priority": 3, "category": "IT", "date": "2024-01-25", "budget": 95000}, {"id": 13, "name": "Надежда Орлова", "status": "ожидает", "priority": 2, "category": "маркетинг", "date": "2024-02-18", "budget": 11000}, {"id": 14, "name": "Олег Тихонов", "status": "в работе", "priority": 1, "category": "логистика", "date": "2024-03-30", "budget": 60000}, {"id": 15, "name": "Полина Егорова", "status": "новая", "priority": 2, "category": "HR", "date": "2024-04-10", "budget": 14000}, ]
console.log(applications)
let newsum = (array) => array.filter(array => array.status === "новая")
console.log(newsum(applications))

let app_new  = (array) => app_sort = array.sort((x,y)=>x.priority-y.priority)
app_new(applications)
console.log(app_sort)

buity_app_list  = applications.map(applications => `ФИО:${applications.name}:Бюджет${applications.budget}Р`)
console.log(buity_app_list)
console.log(applications)

high_budget_app = applications.filter(applications => applications.status === "в работе").sort((a,b)=>b.budget - a.budget)[0];

console.log(high_budget_app)

priority_label_mark = applications.map(applications=>({applications,priorityLabel:applications.priority===1?"высокий":applications.priority===2?"средний":"низкий"}))
console.log(priority_label_mark)