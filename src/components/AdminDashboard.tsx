import { useCookies } from "react-cookie";
import type { VideoContract } from "../contracts/VideoContract";
import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export function AdminDashboard() {
    const [cookies, , removeCookie] = useCookies(['admin_id']);
    const [videos, setVideos] = useState<VideoContract[]>([]);
    const navigate = useNavigate();

    // 🔐 Load videos (with basic auth header)
    function LoadVideos() {
        axios.get(`http://localhost:5050/get-videos`, {
            headers: {
                admin_id: cookies.admin_id
            }
        })
        .then(response => {
            setVideos(response.data);
        })
        .catch(err => {
            console.error("Error loading videos:", err);

            // If unauthorized, force logout
            if (err.response?.status === 401) {
                handleSignout();
            }
        });
    }

    // 🛡️ Protect route
    useEffect(() => {
        if (!cookies.admin_id) {
            navigate('/');
            return;
        }

        LoadVideos();
    }, [cookies.admin_id]);

    // 🚪 Logout
    function handleSignout() {
        removeCookie('admin_id', { path: '/' });
        navigate('/');
    }

    return (
        <div className="container">
            <header className="d-flex justify-content-between align-items-center my-3">
                <h2>Admin Dashboard</h2>
                <button className="btn btn-link" onClick={handleSignout}>
                    Sign Out
                </button>
            </header>

            <section>
                <Link to="/add-video" className="btn btn-primary bi bi-camera-video mb-3">
                    Add New Video
                </Link>

                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Preview</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            videos.length === 0 ? (
                                <tr>
                                    <td colSpan={3} className="text-center">
                                        No videos found
                                    </td>
                                </tr>
                            ) : (
                                videos.map(video => (
                                    <tr key={video.video_id}>
                                        <td>{video.title}</td>

                                        <td>
                                            <iframe
                                                src={video.url}
                                                width={200}
                                                height={100}
                                                title={video.title}
                                                allowFullScreen
                                            ></iframe>
                                        </td>

                                        <td>
                                            <Link
                                                to={`/edit-video/${video.video_id}`}
                                                className="btn btn-warning"
                                            >
                                                <span className="bi bi-pen-fill"></span>
                                            </Link>

                                            <Link
                                                to={`/delete-video/${video.video_id}`}
                                                className="btn btn-danger mx-2"
                                            >
                                                <span className="bi bi-trash-fill"></span>
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )
                        }
                    </tbody>
                </table>
            </section>
        </div>
    );
}