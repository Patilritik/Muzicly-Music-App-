import MusicList from "../Music/MusicList";

const songs = [{ name: "Ramta Jogi", route: "/Sukhwinder Singh/Ramta Jogi" }];

export default function Sukhwinder() {
    return <MusicList singer="Sukhwinder Singh" image="/Images/sukhwinder.jpg" songs={songs} />;
}
