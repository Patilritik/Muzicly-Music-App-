import MusicList from "../Music/MusicList";

const songs = [
    { name: "Dil Diyan Gallan", route: "/Atif Aslam/Dil Diyan Gallan" },
    { name: "Tu Jaane Na", route: "/Atif Aslam/Tu Jane Na" },
];

export default function Atif() {
    return <MusicList singer="Atif Aslam" image="/Images/Atif.jpg" songs={songs} />;
}
