import React from "react";
import Button from "./Button";

export default function ButtonReuse(){

    return (
        <>
            <div>
                <Button text="Save" color="green" />
                <Button text="Add" color="orange"/>
                <Button text="Delete" color="red" />

            </div>
        </>
    )
}