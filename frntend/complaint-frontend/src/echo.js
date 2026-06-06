import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;
const token = localStorage.getItem("token");
const echo = new Echo({
    broadcaster: "reverb",
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: import.meta.env.VITE_REVERB_HOST,
    wsPort: import.meta.env.VITE_REVERB_PORT,
    forceTLS: false,
    enabledTransports: ["ws"],
    thEndpoint: "http://127.0.0.1:8000/broadcasting/auth",

    auth: {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    },
});
console.log(import.meta.env.VITE_REVERB_APP_KEY);
export default echo;





