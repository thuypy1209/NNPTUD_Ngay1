let student = {
    name: "Tung",
    family: "Nguyen",
    age: 18,
    scores: [9, 10, 8],
    birth: {
        year: 2008,
        month: 11,
        day: 1
    },
    getFullName: function () {
        return this.family + " " + this.name
    },
    getBirthDay: function () {
        return `${this.birth.day}/${this.birth.month}/${this.birth.year}`
    },
    getAVGScore: function () {
        return this.scores.reduce(function (sum, e) {
            return sum += e;
        }) / this.scores.length
    }
}
let jsons = '{"name":"Tung","family":"Nguyen","age":18,"scores": [9,10,8], "birth":{"year":2008,"month":11,"day":1}}'

let student1 = {
    name: "Thuy",
    family: "phan",
    age: 22,
    scores: [7, 9, 8],
    birth: {
        year: 2004,
        month: 9,
        day: 12
    },
    getFullName: function () {
        return this.family + " " + this.name
    },
    getBirthDay: function () {
        return `${this.birth.day}/${this.birth.month}/${this.birth.year}`
    },
    getAVGScore: function () {
        return this.scores.reduce(function (sum, e) {
            return sum += e;
        }) / this.scores.length
    }
}
let jsons1 = '{"name":"Thuy","family":"phan","age":22,"scores": [7,9,8], "birth":{"year":2004,"month":9,"day":12}}'


let student2 = {
    name: "Huy",
    family: "Phan",
    age: 22,
    scores: [6, 6, 10],
    birth: {
        year: 2004,
        month: 9,
        day: 12
    },
    getFullName: function () {
        return this.family + " " + this.name
    },
    getBirthDay: function () {
        return `${this.birth.day}/${this.birth.month}/${this.birth.year}`
    },
    getAVGScore: function () {
        return this.scores.reduce(function (sum, e) {
            return sum += e;
        }) / this.scores.length
    }
}
let jsons2 = '{"name":"Huy","family":"Phan","age":22,"scores": [6,6,10], "birth":{"year":2004,"month":9,"day":12}}'

console.log(JSON.parse(jsons));