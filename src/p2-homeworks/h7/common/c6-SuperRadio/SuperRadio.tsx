import React, {ChangeEvent, InputHTMLAttributes, DetailedHTMLProps} from "react";
import s from './SuperRadio.module.css'

type DefaultRadioPropsType = DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>

type SuperRadioPropsType = DefaultRadioPropsType & {
    options?: any[]
    onChangeOption: (option: string) => void
}

const SuperRadio: React.FC<SuperRadioPropsType> = (
    {
        type, name,
        options, value,
        onChange, onChangeOption,
        ...restProps
    }
) => {
    const onChangeCallback = (e: ChangeEvent<HTMLInputElement>) => {
        // onChange, onChangeOption
        onChangeOption(e.currentTarget.value)
    }


    const mappedOptions: any[] = options ? options.map((o, i) => ( // map options with key
        <span className={s.radio}>
            <label key={name + "-" + i}>
                <input
                    // style={{
                    //     display: 'none'
                    // }}
                    type="radio"
                    onChange={onChangeCallback}
                    name={'hw7'}
                    value={o.value}
                    checked={true}

                    // name, checked, value, onChange
                />
                {o}
            </label>
        </span>
    )) : [];

    return (
        <div>
            {mappedOptions}
        </div>
    );
}

export default SuperRadio;
