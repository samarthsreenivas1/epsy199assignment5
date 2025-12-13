import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

interface Props {
    onFileSelected: (file: File) => void;
}

export function FileDropZone({ onFileSelected }: Props) {
    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            if (acceptedFiles && acceptedFiles[0]) {
                onFileSelected(acceptedFiles[0]);
            }
        },
        [onFileSelected]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { "application/pdf": [".pdf"] },
        multiple: false,
    });

    return (
        <div
            {...getRootProps()}
            className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center cursor-pointer hover:border-blue-500 transition-colors bg-slate-900/50"
        >
            <input {...getInputProps()} />
            {isDragActive ? (
                <p className="text-blue-400">Drop the textbook PDF here...</p>
            ) : (
                <p className="text-slate-400">
                    Drag and drop a textbook PDF here, or click to select a file from your
                    computer.
                </p>
            )}
        </div>
    );
}
