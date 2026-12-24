import MusicList from "../Music/MusicList";

const songs = [
    { name: "Ae Mere Humsafar", route: "/Udit Narayan/Ae mere Humsafar" },
    { name: "Dil Ne Ye Kaha Hai", route: "/Udit Narayan/Dil ne ye kaha he" },
];

export default function Udit() {
    return <MusicList singer="Udit Narayan" image="/Images/udit.jpg" songs={songs} />;
}
