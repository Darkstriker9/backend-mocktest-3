import React, { useState } from "react";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { app } from "./firebase"; // your initialized Firebase app

const storage = getStorage(app);

function ImageUpload() {
    const [file, setFile] = useState(null);
    const [imageUrl, setImageUrl] = useState("");
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setError("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!file) {
            setError("Please select an image file first.");
            return;
        }

        setUploading(true);
        setError("");

        try {
            // Create a storage reference, e.g. images/1699999999-photo.png
            const storageRef = ref(storage, `images/${Date.now()}-${file.name}`);

            // Upload the file
            const snapshot = await uploadBytes(storageRef, file);

            // Retrieve the download URL
            const url = await getDownloadURL(snapshot.ref);

            setImageUrl(url);
        } catch (err) {
            console.error("Upload failed:", err);
            setError("Failed to upload image. Please try again.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div style={{ maxWidth: 480, margin: "0 auto", textAlign: "center" }}>
            <h2>Upload and Display Image</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                />
                <br />
                <button type="submit" disabled={uploading} style={{ marginTop: 12 }}>
                    {uploading ? "Uploading..." : "Upload Image"}
                </button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {imageUrl && (
                <div style={{ marginTop: 20 }}>
                    <p>Uploaded Image:</p>
                    <img
                        src={imageUrl}
                        alt="Uploaded"
                        style={{ maxWidth: "100%", borderRadius: 8 }}
                    />
                </div>
            )}
        </div>
    );
}

export default ImageUpload;