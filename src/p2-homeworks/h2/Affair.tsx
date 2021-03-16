import React from "react";
import {AffairType} from "./HW2";
import st from './Affairs.module.css'

type AffairPropsType = {
    // key не нужно типизировать
    affair: AffairType // need to fix any
    deleteAffairCallback: (_id: number) => void// need to fix any
}

function Affair(props: AffairPropsType) {
    const deleteCallback = () => {
        props.deleteAffairCallback(props.affair._id)
    };
    const stPriority = st[props.affair.priority]
    return (
        <div className={st.propertyCol}>
            <span>{props.affair.name} </span>
            <span className={stPriority}>{props.affair.priority} </span>
            <button onClick={deleteCallback}>X</button>
        </div>
    );
}

export default Affair;
