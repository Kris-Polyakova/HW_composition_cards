import React from "react";
import { Button } from "./Button";
import { Picture } from "./Picture";


export function Card({ title, text, children }) {

    const picture = React.Children.toArray(children).filter(
        child => React.isValidElement(child) && child.type === Picture
    );

    const button = React.Children.toArray(children).filter(
        child => React.isValidElement(child) && child.type === Button
    );
    
    return(
        <div className="card">
            {picture}
            <div className="card-items-regular">
                <h2 className="card-title">{title}</h2>
                <p className="card-text">{text}</p>
            </div>
            {button}
        </div>
    )

}