import axiosInstance from "../Instance/AxiosInstance";

const Login = async (data) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const res = await axiosInstance.post("/login", data);
    return res;
  } catch (error) {
    throw error;
  }
};

export default Login;
