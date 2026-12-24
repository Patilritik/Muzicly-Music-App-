import MusicList from "../Music/MusicList";

const songs = [
    { name: "Raataan Lambiyan", route: "/Jubin Nautiyal/Raatan Lambiya" },
    { name: "Dil Jaaniya", route: "/Jubin Nautiyal/Dil Jaaniya" },
];

export default function Jubin() {
    return <MusicList singer="Jubin Nautiyal" image="/Images/JUBIN.jpg" songs={songs} />;
}
