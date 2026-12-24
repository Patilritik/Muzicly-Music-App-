import MusicList from "../Music/MusicList";

const songs = [
    { name: "Phir Mohabbat", route: "/Arijit-Singh/Phir Mohabbat" },
    { name: "Kesariya", route: "/Arijit-Singh/Kesariya" },
    { name: "Apna Bana Le", route: "/Arijit-Singh/Apna bana le" },
    { name: "O Mahi O Mahi", route: "/Arijit-Singh/O Mahi O mahi" },
    { name: "Tum Hi Ho", route: "/Arijit-Singh/Tum hi ho" },
];

export default function Arijit() {
    return <MusicList singer="Arijit Singh" image="/Images/ArijitSingh1280821.jpg" songs={songs} />;
}
