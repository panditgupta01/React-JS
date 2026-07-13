import { useState } from "react";

export default function LikeButton(){
    let likeStyle = {color : "red"};
    let [isLiked, setIsLiked] = useState(false);
    function isClick() {
        setIsLiked(!isLiked);
    }
    return (
        <p onClick={isClick} >
            {isLiked?(
                <i className="fa-solid fa-heart" style={likeStyle}></i>
                ): (
                <i className="fa-regular fa-heart"></i>
                )}
        </p>
    )
}