import React, {ChangeEvent, DetailedHTMLProps, InputHTMLAttributes} from 'react';
import {makeStyles} from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import Slider from '@material-ui/core/Slider';

const useStyles = makeStyles({
    root: {
        width: 300,
    },
});
// type SuperDoubleRangePropsType = {
//     onChangeRange?: (value: number) => void
//     val1:number
// }

function valuetext(value: number) {
    return `${value}`;
}

export default function RangeSlider (
    {val1, onChangeCallback}: any
) {
    const classes = useStyles();
    const [value, setValue] = React.useState<number[]>([val1, 80]);

    const handleChange = (event: ChangeEvent<{}>, newValue: number | number[]) => {
        setValue(newValue as number[]);
        onChangeCallback(value[0])
    };

    return (
        <div className={classes.root}>
            <Typography id="range-slider" gutterBottom>
            </Typography>
            <Slider
                step={1}
                value={[val1, value[1]]}
                onChange={handleChange}
                valueLabelDisplay="auto"
                aria-labelledby="range-slider"
                getAriaValueText={valuetext}
            />
        </div>
    );
}
