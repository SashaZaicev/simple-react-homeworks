import React from "react";
import Affair from "./Affair";
import {AffairType, FilterType} from "./HW2";
import affairStyle from "./Affairs.module.css"

type AffairsPropsType = { //// need to fix any
    data: Array<AffairType>
    setFilter: (value: FilterType) => void
    deleteAffairCallback: (_id: number) => void
    filter: FilterType
}

function Affairs(props: AffairsPropsType) {
    const mappedAffairs = props.data.map((a: AffairType) => (
        <Affair // should work
            key={a._id} // кеи ОБЯЗАТЕЛЬНЫ в 99% - так что лучше их писать всегда при создании компонент в мапе
            affair={a}
            deleteAffairCallback={props.deleteAffairCallback}
        />
    ))

    const setAll = (value: FilterType) => {
        props.setFilter(value)
    }; // need to fix
    const setHigh = (value: FilterType) => {
        props.setFilter(value)
    };
    const setMiddle = (value: FilterType) => {
        props.setFilter(value)
    };
    const setLow = (value: FilterType) => {
        props.setFilter(value)
    };
    const btnStyleAll = affairStyle.styleFilter + ' ' + (props.filter === 'all' ? affairStyle.active : '')
    const btnStyleHigh = affairStyle.styleFilter + ' ' + (props.filter === 'high' ? affairStyle.active : '')
    const btnStyleMiddle = affairStyle.styleFilter + ' ' + (props.filter === 'middle' ? affairStyle.active : '')
    const btnStyleLow = affairStyle.styleFilter + ' ' + (props.filter === 'low' ? affairStyle.active : '')
    return (
        <div className={affairStyle.affairSize}>

            <div>
                {mappedAffairs}
            </div>
            <div>
                <button className={btnStyleAll} onClick={() => setAll('all')}>All</button>
                <button className={btnStyleHigh} onClick={() => setHigh('high')}>High</button>
                <button className={btnStyleMiddle} onClick={() => setMiddle('middle')}>Middle</button>
                <button className={btnStyleLow} onClick={() => setLow('low')}>Low</button>
            </div>

        </div>
    );
}

export default Affairs;
