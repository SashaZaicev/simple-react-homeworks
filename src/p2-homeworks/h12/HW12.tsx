import React from "react";
import s from "./HW12.module.css";
import SuperSelect from "../h7/common/c5-SuperSelect/SuperSelect";
import {useDispatch, useSelector} from "react-redux";
import {AppStoreType} from "../h10/bll/store";
import {action} from "./bll/themeReducer";

const themes = ["dark", "red", "some"];

function HW12() {
    const theme = useSelector<AppStoreType>(state => {
        return state.theme.themes
    })

    const dispatch = useDispatch()
    const changeTheme = (valueTheme: string) => {
        dispatch(action.changeThemeC(valueTheme))
    }

    // useDispatch, onChangeCallback
    return (
        <div className={s[theme + '-back']}>
            <hr/>
            <span className={s[theme + '-text']}>
                homeworks 12
            </span>

            {/*should work (должно работать)*/}
            {/*SuperSelect or SuperRadio*/}
            <div><SuperSelect
                options={themes}
                onChangeOption={changeTheme}
            /></div>

            <hr/>
        </div>
    );
}

export default HW12;
