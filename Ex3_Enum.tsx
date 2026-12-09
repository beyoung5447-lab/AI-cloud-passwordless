import React from 'react'

const Ex3_Erum: React.FC = () => {
    enum Mycolor { red, green, blue, pink, orange }
    let col: Mycolor = Mycolor.green;

    enum grade {
        bronze = 100,
        silver,
        gold,
        diamond
    }
    let mygrade: grade = grade.gold;

    return (
        <div>
            <p>{col}</p>
            <p>selected color:{Mycolor[col]}</p>
            <p>{mygrade}</p>
            <p>등급이름: {grade[mygrade]}</p>
        </div>
    )
}

export default Ex3_Erum