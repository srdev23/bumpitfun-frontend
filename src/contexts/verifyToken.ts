import instance from "../utils/axios";
const verifyToken = async (token: string): Promise<boolean> => {
    if (!token || token === '') {
        return false;
    }
    try {
        const response = await instance.post('/auth/verifyToken', { token });
        if (response.status === 200) {
            return true;
        } else if ( response.status === 201 ) {
            return false;
        } else {
            return false;
        }
    } catch (error) {
        console.error("Invalid token", error);
        return false;
    }
};

export default verifyToken;