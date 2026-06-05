// Задание 1
let obj = {
    price1: 100,
    price2: 150,
    price3: 200,
    price4: 100,
    price5: 150
};



const totalScore = Object.values(obj).reduce((сумма,price) => сумма + price, 0);
console.log(totalScore);
// Задание 1

// Задание 2

let array = [ 
    {id: 1, name: 'apple'}, 
    {id: 2, name: 'watermelon'}, 
    {id: 3, name: 'qiwi'}, 
    {id: 4, name: 'lemon'} 
]



const arr = array.map(object => [object.id, object.name]);
console.log(arr);

// Задание 2

// Задание 3

function logString() {
  let sum = ""
  for (let i = 0; i < arguments.length; i++) {
    sum += ' ' + arguments[i];
  }
  return console.log(sum);
}
logString("Hello", "my", "world!")

// Задание 3

// Задание 4
function checkObj(obj) {
    return obj.hasOwnProperty('particle');
}
console.log(checkObj({id: 1, particle: 10}));
console.log(checkObj({id: 2, name: "tag"}));


//Задание 4

//адание 5
function generateArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (!Array.isArray(arr[i]) && typeof arr[i] === 'object' && arr[i] !== null) {
            arr[i] = Object.values(arr[i]);
        }
    }
    return arr;
}


let array = [[1], {id: 40}, [100], [300], {part: 10}];
console.log(generateArray(array)); 
Задание 5


// Задание 6
let users = [
    {id: 1, name: 'Alex', lastname: 'Wilyam', age: 20},
    {id: 2, name: 'Steven', lastname: 'King', age: 34} 
]

// Задание 7
const products = [
    {id: 1, title: 'велосипед', price: 45000, count: 3, marks: [5, 5, 5]},
    {id: 2, title: 'ролики', price: 3500, count: 15, marks: [4, 5, 3]},
    {id: 3, title: 'самокат', price: 1200, count: 8, marks: [5, 4, 3, 5]},
    {id: 4, title: 'лыжи', price: 890, count: 2, marks: [4, 4]},
    {id: 5, title: 'сноуборд', price: 850, count: 5, marks: [5, 5, 4, 5]}
]

let task1 = products.filter(p => p.count > 10)
console.log(task1)

let task2 = products.find(p => p.price >= 800 && p.price <= 900)
console.log(task2)

let task3 = [...products].sort((a, b) => b.price - a.price)
console.log(task3)

let task4 = products.reduce((sum, p) => sum + (p.price * p.count), 0)
console.log(task4)

let task5 = products.map(p => ({...p, marks_total: p.marks.reduce((s, m) => s + m, 0)})).sort((a, b) => b.marks_total - a.marks_total)
console.log(task5)

// Задание 8
class Email {
    constructor(email) {
        this._email = email
    }
    
    get isValid() {
        if (!this._email) return false
        let atIndex = this._email.lastIndexOf('@')
        if (atIndex === -1) return false
        let login = this._email.substring(0, atIndex)
        let domain = this._email.substring(atIndex + 1)
        let forbidden = /[*#$%^]/
        if (forbidden.test(login)) return false
        let domainParts = domain.split('.')
        let lastPart = domainParts[domainParts.length - 1]
        if (lastPart.length > 3) return false
        return true
    }
    
    setEmail(emailArray) {
        if (Array.isArray(emailArray) && emailArray.length === 3) {
            this._email = `${emailArray[0]}@${emailArray[1]}.${emailArray[2]}`
        }
    }
    
    get email() {
        return this._email
    }
}

let email1 = new Email("user@gmail.com")
console.log(email1.isValid)
let email2 = new Email("bad*login@mail.ru")
console.log(email2.isValid)
email2.setEmail(["newEmail", "gmail", "com"])
console.log(email2.email)
console.log(email2.isValid)

// задание  9
class Contact extends Email {
    constructor(email, phone) {
        super(email)
        this._phone = phone
    }
    
    get phoneType() {
        if (!this._phone) return "Неизвестный"
        let hasPlus = this._phone.startsWith('+')
        if (!hasPlus) return "Неизвестный"
        let cleanPhone = this._phone.substring(1)
        if (cleanPhone.length === 12) return "Мобильный"
        if (cleanPhone.length === 18) return "Городской"
        return "Неизвестный"
    }
    
    get phone() {
        return this._phone
    }
}

let contact1 = new Contact("john@gmail.com", "+791234567890")
console.log(contact1.email)
console.log(contact1.phone)
console.log(contact1.phoneType)

let contact2 = new Contact("anna@mail.ru", "+749512345678901234")
console.log(contact2.email)
console.log(contact2.phone)
console.log(contact2.phoneType)
