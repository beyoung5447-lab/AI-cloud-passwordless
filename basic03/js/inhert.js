
class BookC{
    constructor(title,price){
        this.title = title;
        this.price = price;
    }
    buy(){
        return `${this.title} 을 ${this.price} 원에 구매 했음`;
    }
}
class TextBook extends BookC{
    constructor(title,price,major){
        super(title,price); 
        this.major = major; 
    }
    buyTextBook(){ 
        return `${this.major} 전공서적 , ${this.title} 을  구매 했음`;
    }
}
