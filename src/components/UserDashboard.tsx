import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import type { VideoContract } from "../contracts/VideoContract";
import axios from "axios";

export function UserDashBoard() {

    const [cookies, , removeCookie] = useCookies(['userid']);
    const [videos, setVideos] = useState<VideoContract[]>([]);
    const [search, setSearch] = useState('');

    const navigate = useNavigate();

    // 🔐 Load videos
    function LoadVideos() {
        axios.get(`http://localhost:5050/get-videos`)
            .then(response => {
                setVideos(response.data);
            })
            .catch(err => {
                console.error(err);
                alert("Failed to load videos");
            });
    }

    // 🛡️ Protect route
    useEffect(() => {
        if (!cookies.userid) {
            navigate('/user-login');
            return;
        }

        LoadVideos();
    }, [cookies.userid]);

    // 🚪 Logout
    function handleSignout() {
        removeCookie('userid', { path: '/' });
        navigate('/');
    }

    // 🔍 Filter videos
    const filteredVideos = videos.filter(v =>
        v.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mt-3">

            <header className="d-flex justify-content-between align-items-center">
                <h2>{cookies.userid} - Dashboard</h2>
                <button onClick={handleSignout} className="btn btn-link">
                    Signout
                </button>
            </header>

            {/* 🔍 Search */}
            <div className="my-3">
                <input
                    type="text"
                    placeholder="Search videos..."
                    className="form-control"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <section className="d-flex flex-wrap">

                {
                    filteredVideos.length === 0 ? (
                        <p>No videos found</p>
                    ) : (
                        filteredVideos.map(video => (
                            <div
                                key={video.video_id}
                                className="card m-2 p-1"
                                style={{ width: '250px' }}
                            >
                                <iframe
                                    src={video.url}
                                    height="200"
                                    title={video.title}
                                    allowFullScreen
                                ></iframe>

                                <div className="card-header">
                                    <h5>{video.title}</h5>
                                </div>

                                <div className="card-body">
                                    {video.description}
                                </div>

                                <div className="card-footer">
                                    <span className="bi bi-hand-thumbs-up">
                                        {" "} {video.likes}
                                    </span>

                                    <span className="bi bi-eye mx-2">
                                        {" "} {video.views}
                                    </span>

                                    <button className="btn btn-success btn-sm">
                                        Watch Later
                                    </button>
                                </div>
                            </div>
                        ))
                    )
                }

            </section>
        </div>
    );
}