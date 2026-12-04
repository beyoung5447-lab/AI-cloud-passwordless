
class Animal {
    constructor() {
        if (new.target == Animal) {
            throw new Error("Animal 클래스는 new 키워드로 객체를 생성할 수 없음");
        }
    }
    eat() {
        throw new Error("eat() 메서드를 반드시 구현해야 합니다.");
    }
    sleep() {
        throw new Error("sleep() 메서드를 반드시 구현해야 합니다.");
    }
}

class Dog extends Animal {
    eat() {
        console.log("강아지가 먹는다");
    }
    sleep() {
        console.log("강아지가 잔다");
    }
}