import { dispatch } from "../../store";
import { getUserData } from "../../store/reducers/userInfo";
import { setLoading } from "../../store/reducers/loading";

export const isSPL_CA = (address: string): boolean => {
    const CA_Regex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
    return CA_Regex.test(address);
};

export const sliceFunc = (address: string): string => {
    // Slice the address
    const start = address.slice(0, 6); // First 4 characters
    const end = address.slice(-4); // Last 4 characters

    return `${start}...${end}`; // Return the formatted string
};

export const fixedValue = (value: number): string => {
    if (value === 0)
        return value.toString();
    return value.toFixed(4);
}

export const updateNewData = async (isDisplayLoading: boolean) => {
    if (isDisplayLoading) {
        dispatch(setLoading(true));
        await dispatch(getUserData());
        dispatch(setLoading(false));
    } else
        await dispatch(getUserData());
}