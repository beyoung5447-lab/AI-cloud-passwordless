import React from 'react'

const Ex2_Literal: React.FC = () => {

    let color1: string = "red";
    color1 = "orange";
    color1 = "아무색상";

    
    let color2 : "red" | "green" | "blue" = "red";
    color2 = "blue";

    let grade: 1|2|3=1;
    const status : 200|400|404|500=200;
function getOrderMessage(status: "READY" | "SHIPPING" | "COMPLETE" | "CANCEL"): string {
    switch (status) {
        case "READY":
            return "상품 준비 중";
            break;
        case "SHIPPING":
            return "배송 중";
            break;
        case "COMPLETE":
            return "배송 완료";
            break;
        default:
            break;
    }
    return "";
}

    return (
        <div>
<p>{getOrderMessage("READY")}</p>

            <p>{getOrderMessage("SHIPPING")}</p>

            <p>{getOrderMessage("COMPLETE")}</p>

            <p>{getOrderMessage("CANCEL")}</p>
        </div>
    )
}

export default Ex2_Literal