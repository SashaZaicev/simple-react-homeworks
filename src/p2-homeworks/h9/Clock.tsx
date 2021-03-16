import React, {useEffect, useState} from "react";
import SuperButton from "../h4/common/c2-SuperButton/SuperButton";
import st from './Сlock.module.css'

function Clock() {
    const [timerId, setTimerId] = useState<number>(0);
    const [date, setDate] = useState<Date>(new Date());
    const [show, setShow] = useState<boolean>(false);

    const stop = () => {
        clearInterval(timerId)
    }
    const start = () => {
        stop()
        const id: number = window.setInterval(() => {
            setDate(new Date())
        }, 1000);
        setTimerId(id)
    }

    const onMouseEnter = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        let target = event.target;
        setShow(true)
    };
    const onMouseLeave = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        let target = event.target;
        setShow(false)
    };

    const stringTime = date.toLocaleTimeString(); // fix with date
    const stringDate = date.toLocaleDateString(); // fix with date

    return (
        <div>
            <div className={st.colorWave}>
                <div className={st.clockSee}
                     onMouseEnter={onMouseEnter}
                     onMouseLeave={onMouseLeave}
                >
                    {stringTime}
                </div>
            </div>
            {show && (
                <div className={st.clockSees}>
                    {stringDate}
                </div>
            )}

            <div className={st.btnControl}>
                <SuperButton onClick={start}>start</SuperButton>
                <SuperButton onClick={stop}>stop</SuperButton>
            </div>
        </div>
    );
}

export default Clock;
