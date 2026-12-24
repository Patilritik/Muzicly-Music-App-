import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from '../Home/Home'
import Arijit from '../Singer.jsx/Arijit'
import Atif from '../Singer.jsx/Atif'
import Jubin from '../Singer.jsx/Jubin'
import Udit from '../Singer.jsx/Udit'
import Kesariya from '../AllSong/Kesariya'
import Apnabanale from '../AllSong/Apnabanale'
import PhirMohabbat from '../AllSong/PhirMohabbat'
import Tumhiho from '../AllSong/Tumhiho'
import OMahi from '../AllSong/OMahi'
import Dildiyangallan from '../AllSong/Dildiyangallan'
import Tujanena from '../AllSong/Tujanena'
import RaatanLambiya from '../AllSong/Raatan Lambiya'
import Diljaniya from '../AllSong/Diljaniya'
import AemereHumsafar from '../AllSong/AemereHumsafar'
import DilneyeKaha from '../AllSong/Dilneyekaha'
import RamtaJogi from '../AllSong/RamtaJogi'
import Sukhwinder from '../Singer.jsx/Sukhwinder'

function MyRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/Arijit-Singh" element={<Arijit />} />
                <Route path="/Atif Aslam" element={<Atif />} />
                <Route path="/Jubin Nautiyal" element={<Jubin />} />
                <Route path="/Udit Narayan" element={<Udit />} />
                <Route path="/Sukhwinder Singh" element={<Sukhwinder />} />

                <Route path="/Arijit-Singh/Kesariya" element={<Kesariya />} />
                <Route path="/Arijit-Singh/Apna bana le" element={<Apnabanale />} />
                <Route path="/Arijit-Singh/Phir Mohabbat" element={<PhirMohabbat />} />
                <Route path="/Arijit-Singh/Tum hi ho" element={<Tumhiho />} />
                <Route path="/Arijit-Singh/O Mahi O mahi" element={<OMahi />} />

                <Route path="/Atif Aslam/Dil Diyan Gallan" element={<Dildiyangallan />} />
                <Route path="/Atif Aslam/Tu Jane Na" element={<Tujanena />} />

                <Route path="/Jubin Nautiyal/Raatan Lambiya" element={<RaatanLambiya />} />
                <Route path="/Jubin Nautiyal/Dil Jaaniya" element={<Diljaniya />} />

                <Route path="/Udit Narayan/Ae mere Humsafar" element={<AemereHumsafar />} />
                <Route path="/Udit Narayan/Dil ne ye kaha he" element={<DilneyeKaha />} />

                <Route path="/Sukhwinder Singh/Ramta Jogi" element={<RamtaJogi />} />
                <Route
                    path="*"
                    element={
                        <main className="grid min-h-screen place-items-center px-5 text-center text-white">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">404 · Not found</p>
                                <h1 className="mt-3 text-4xl font-bold">That track took a wrong turn.</h1>
                                <Link to="/" className="mt-6 inline-block rounded-xl bg-violet-400 px-5 py-3 font-semibold text-slate-950 hover:bg-violet-300">
                                    Return to Muzicly
                                </Link>
                            </div>
                        </main>
                    }
                />
            </Routes>
        </BrowserRouter>
    )
}

export default MyRoutes
