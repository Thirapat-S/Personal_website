import React, { useEffect, useRef, useState } from 'react'
import { BiSolidFilePlus, BiTrash, BiTrashAlt } from "react-icons/bi";
const images = import.meta.glob('../assets/projectImage/*', { eager: true, import: 'default' });

const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

function getImageUrl(filename) {
    if (!filename) return null;
    const match = Object.entries(images).find(([path]) => path.endsWith(filename));
    return match ? match[1] : null;
}

function isAllowType(file) {
    if (!file) return false;
    const ext = file.name.split('.').pop().toLowerCase();
    return ALLOWED_EXTENSIONS.includes(ext);
}

function ImageDropZone({ value, onChange }) {
    const fileInputRef = useRef(null);
    const [dragOver, setDragOver] = useState(false);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        const previewUrl = file ? URL.createObjectURL(file) : getImageUrl(value) || null;
        setPreview(previewUrl);
    }, [file, value]);

    const handleChange = (e) => {
        const selected = e.target.files[0];

        if (!isAllowType(selected)) {
            return;
        }

        setFile(selected);
        onChange(selected);
    }

    const handleDrop = (e) => {
        e.preventDefault();

        if (preview) {
            return;
        }

        setDragOver(false);
        const selected = e.dataTransfer.files[0];

        if (!isAllowType(selected)) {
            return;
        }

        setFile(selected);
        onChange(selected);
    }

    if (import.meta.env.DEV) {
        console.log('value:', value);
        console.log('preview:', preview);
    }

    return (
        <div>
            <div 
                className={`rounded flex flex-col items-center justify-center min-h-40 ${dragOver ? "bg-gray-300": "bg-gray-200"}`}
                onClick={() => fileInputRef.current.click()}
                onDragOver={(e) => {
                    e.preventDefault();

                    if (preview) {
                        return;
                    }

                    setDragOver(true);
                }}
                
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => handleDrop(e)}
            >


                {preview ? <img src={preview} alt='image' className='h-100'/> : <>
                    <BiSolidFilePlus className='w-7 h-7'/>
                    <span>Drag over here</span>   
                </>}

                <input 
                    type="file" 
                    name="image-filename" 
                    id="image-dragging" 
                    disabled={preview ? true : false}
                    className='hidden'
                    ref={fileInputRef}
                    onChange={(e) => handleChange(e)}
                />
            </div>
            <div className="mt-2">
                {preview ?             
                    <button 
                        className='bg-red-500 text-white text-xl px-2 py-1 w-30 rounded font-bold cursor-pointer hover:bg-red-700 flex items-center justify-center gap-2'
                        onClick={() => setPreview(null)}
                    >
                        <BiTrashAlt />
                        <span>Delete</span>
                    </button> : ""}

            </div>
        </div>
    )
}

export default ImageDropZone