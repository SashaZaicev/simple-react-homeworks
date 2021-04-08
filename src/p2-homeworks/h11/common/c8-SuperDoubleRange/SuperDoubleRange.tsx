import React, {ChangeEvent, DetailedHTMLProps, InputHTMLAttributes} from "react";
import s from "./SuperDoubleRange.module.css";
import RangeSlider from "./DoubleRangeSlider";

type DefaultInputPropsType = DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;

type SuperDoubleRangePropsType = DefaultInputPropsType & {
    // onChangeRange?: (value: [number, number]) => void
    // value?: [number, number]
    val1: number
    // val2: number
    onChangeRange?: (value: number) => void
    // setValue2?:(value: number)=>void
    // min, max, step, disable, ...
}

const SuperDoubleRange: React.FC<SuperDoubleRangePropsType> = (
    {
        type,
        onChangeRange,
        value,
        onChange, className,
        min, max, step,
        val1,
        disabled,
        ...restProps
        // min, max, step, disable, ...
    }
) => {
    // сделать самому, можно подключать библиотеки
    const onChangeCallback = (value: number) => {
        // onChange && onChange(e); // сохраняем старую функциональность
        // onChangeRange && onChangeRange(newVal);
        onChangeRange && onChangeRange(value);
        // onChangeRange && onChangeRange(e.currentTarget.max);
    }
    const finalRangeClassName = `${s.range} ${className ? className : ""}`;
    return (
        <>
            <RangeSlider {...restProps} onChangeCallback={onChangeCallback} val1={val1}/>
            <div className={s.storyRange}><span> 0 </span> 100</div>
            {/*<input*/}
            {/*    min={0}*/}
            {/*    max={100}*/}
            {/*    type={"range"}*/}
            {/*    onChange={onChangeCallback}*/}
            {/*    className={finalRangeClassName}*/}
            {/*    value={[20,40]}*/}
            {/*    multiple*/}

            {/*     // отдаём инпуту остальные пропсы если они есть (value например там внутри)*/}
            {/*/>*/}
        </>
    );
}

export default SuperDoubleRange;
