import React from "react";
import SuperButton from "../h4/common/c2-SuperButton/SuperButton";
import {useDispatch, useSelector} from "react-redux";
import {AppStoreType} from "./bll/store";
import {loadingAC, loadingNewAC} from "./bll/loadingReducer";
import preloader from "./assets/preloader.svg"
import preload from "./assets/preload.gif"
import rabbitBtn from "./assets/rabbitvector.png"

import s from "../h4/common/c2-SuperButton/SuperButton.module.css"


function HW10() {

    // useSelector, useDispatch
    const loading = useSelector<AppStoreType>(state => state.loading.loading) //mapStateToProps
    const loadingNew = useSelector<AppStoreType>(state => state.loading.loadingNew) //mapStateToProps
    const dispatch = useDispatch() // mapDispatchToProps
    // const loading = false;

    const setLoading = (loading: boolean) => {
        dispatch(loadingAC(loading))
        setTimeout(() => {
            dispatch(loadingAC(!loading))
        }, 2000)
        // dispatch.loadingAC
        // dispatch
        // setTimeout
        // console.log("loading...");
    };
    const showRabbit = (loading: boolean) => {
        dispatch(loadingNewAC(loading))
        setTimeout(() => {
            dispatch(loadingNewAC(!loading))
        }, 3000)
    };

    return (
        <div>
            {loadingNew ?
                (<div>
                    <hr/>
                    homeworks 10

                    {/*should work (должно работать)*/}
                    {loading
                        ? (
                            <div><img style={{
                                "marginLeft": "40%"
                            }} src={preloader} alt=""/></div>
                        ) : (<div>
                                <div>
                                    <SuperButton onClick={() => setLoading(true)}>set loading...</SuperButton>
                                </div>
                                <div className={s.use1}>
                                    <button  onClick={() => showRabbit(false)}>
                                        <img src={rabbitBtn} alt="show rabbit..."/></button>
                                </div>
                            </div>
                        )
                    }

                    <hr/>
                </div>)
                : (<div><img style={{
                    "width": "50%",
                    "height": "300px",
                    "marginLeft": "25%"
                }} src={preload} alt=""/>
                    {/*для личного творчества, могу проверить*/}
                    {/*<Alternative/>*/}
                    <hr/>
                </div>)}
        </div>
    );
}

export default HW10;
