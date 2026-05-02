const axios = require("axios");

const AUTH_URL = "http://20.207.122.201/evaluation-service/auth";

async function getToken() {
  try {
    const response = await axios.post(AUTH_URL, {
      clientID: "1c73bdda-664a-457b-8c6e-36fb64f2c33f",
      clientSecret: "vKDYrxfndHEBwAVe"
    });

    console.log("Access Token:");
    console.log(response.data);

  } catch (err) {
    console.log("Error:", err.response?.data || err.message);
  }
}

getToken();