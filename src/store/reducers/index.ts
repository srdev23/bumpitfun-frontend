import { combineReducers } from "redux";
// import reducers
// import users from "./users";
import loading from "./loading";
import userInfo from "./userInfo";

const reducers = combineReducers({
    // users,
    loading,
    userInfo,
});

export default reducers;