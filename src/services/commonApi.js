import axios from "axios";

const commonApi = async (httpMethod, url, reqBody, reqHeader) => {
  const reqConfig = {
    method: httpMethod,
    url,
    data: reqBody,
    headers: reqHeader ? reqHeader : { "Content-type": "application/json" },
    // withCredentials: true,
  };
  return await axios(reqConfig)
    .then((res) => {
      return res;
    })
    .catch((error) => {
      throw error;
      //instead of return error, we throw it to be caught by the caller of commonApi, so that they can handle it appropriately (e.g., show an error message to the user).
    });
};

export default commonApi;
