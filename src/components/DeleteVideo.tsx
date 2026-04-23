import { Link, useNavigate, useParams } from "react-router-dom";
import type { VideoContract } from "../contracts/VideoContract";
import { useState, useEffect } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";

export function DeleteVideo() {

    const [cookies, , removeCookie] = useCookies(['admin_id']);
    const [video, setVideo] = useState<VideoContract | null>(null);

    const navigate = useNavigate();
    const params = useParams();

    // 🚪 Logout helper
    function handleSignout() {
        removeCookie('admin_id', { path: '/' });
        navigate('/');
    }

    // 🔐 Load video
    function LoadVideo(id: number) {
        axios.get(`http://localhost:5050/get-video/${id}`, {
            headers: {
                admin_id: cookies.admin_id
            }
        })
        .then(response => {
            if (response.data.length === 0) {
                alert("Video not found");
                navigate('/admin-dashboard');
                return;
            }
            setVideo(response.data[0]);
        })
        .catch(err => {
            console.error(err);

            if (err.response?.status === 401) {
                handleSignout();
            } else {
                alert("Failed to load video");
            }
        });
    }

    // 🛡️ Protect route + validate ID
    useEffect(() => {
        if (!cookies.admin_id) {
            navigate('/');
            return;
        }

        const id = Number(params.id);

        if (!id) {
            alert("Invalid video ID");
            navigate('/admin-dashboard');
            return;
        }

        LoadVideo(id);

    }, [cookies.admin_id, params.id]);

    // 🗑️ Delete
    function handleDeleteClick() {

        const id = Number(params.id);

        axios.delete(`http://localhost:5050/delete-video/${id}`, {
            headers: {
                admin_id: cookies.admin_id
            }
        })
        .then(() => {
            alert('Video Deleted Successfully');
            navigate('/admin-dashboard');
        })
        .catch(err => {
            console.error(err);
            alert('Failed to delete video');
        });
    }

    return (
        <div className="container mt-3">
            <h2>Delete Video</h2>

            {
                video === null ? (
                    <p>Loading...</p>
                ) : (
                    <>
                        <h4>Are you sure?</h4>

                        <dl>
                            <dt>Title</dt>
                            <dd>{video.title}</dd>

                            <dt>Preview</dt>
                            <dd>
                                <iframe
                                    src={video.url}
                                    width={300}
                                    height={200}
                                    title={video.title}
                                    allowFullScreen
                                ></iframe>
                            </dd>
                        </dl>

                        <button
                            onClick={handleDeleteClick}
                            className="btn btn-danger"
                        >
                            Yes
                        </button>

                        <Link
                            to="/admin-dashboard"
                            className="btn btn-warning mx-2"
                        >
                            No
                        </Link>
                    </>
                )
            }
        </div>
    );
}