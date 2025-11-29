import React, { useEffect, useRef, useState } from 'react';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import CommonButton from '@/components/CommonButton';

import ProgressBar from "@ramonak/react-progress-bar";
import { Card, CardContent } from '@/components/ui/card';
import { Upload } from 'lucide-react';

import {
    ViewerApp,
    FileTransferPlugin,
    AssetManagerPlugin,
    AssetExporterPlugin,
    CanvasSnipperPlugin,
    MaterialConfiguratorPlugin,
    PopmotionPlugin,
    addBasePlugins,
    GLTFDracoExportPlugin
} from "webgi";
// Dynamically import webgi to ensure it only loads on the client

const FileUpload = () => {
    window.global = window;
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [downloadProgress, setDownloadProgress] = useState(0);
    const [viewer, setViewer] = useState();
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef(null);



    const imageUrl = import.meta.env.VITE_IMG_URL + "configurator/static/";

    const handleFileChange = (event) => {
        console.log(":event.target.files", event.target.files);
        setSelectedFiles(event.target.files);
    };

    const handleDragOver = (event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragActive(true);
    };

    const handleDragLeave = (event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragActive(false);
    };

    const handleDrop = (event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragActive(false);
        if (event.dataTransfer?.files?.length) {
            setSelectedFiles(event.dataTransfer.files);
        }
    };

    const handleUpload = async () => {
        const folderName = '3DM-to-GLB/';
        const newUploadedFiles = [];
        let uploadedCount = 0;

        const s3 = new S3Client({
            region: import.meta.env.VITE_AWS_REGION,
            credentials: {
                accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
                secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
            },
        });

        for (const file of Array.from(selectedFiles)) {
            console.log(":file", file)
            const key = `${folderName}${file.name}`;

            // Convert File to ArrayBuffer to ensure compatibility with AWS SDK
            const arrayBuffer = await file.arrayBuffer();

            const params = {
                Bucket: import.meta.env.VITE_S3_BUCKET_NAME,
                Key: key,
                Body: arrayBuffer,
                ContentType: file.type || 'application/octet-stream',
            };

            try {
                const command = new PutObjectCommand(params);
                await s3.send(command);

                const fileUrl = `https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${import.meta.env.VITE_AWS_REGION}.amazonaws.com/${key}`;
                newUploadedFiles.push(fileUrl);
                uploadedCount++;

                setUploadProgress(Math.round((uploadedCount / selectedFiles.length) * 100));

                if (uploadedCount === selectedFiles.length) {
                    setUploadedFiles((prev) => [...prev, ...newUploadedFiles]);
                }
            } catch (err) {
                console.error('Error uploading file:', err);
            }
        }
    };

    async function setupViewer() {
        // Initialize the viewer
        const viewer = new ViewerApp({
            canvas: document.getElementById("3d-canvas"),
            useRgbm: true,
            assetManager: {},
        });
        setViewer(viewer);
    }

    const setViewerControls = async (uploadedFiles) => {
        const manager = await viewer.getPlugin(AssetManagerPlugin);

        await addBasePlugins(viewer);

        await viewer.addPlugin(CanvasSnipperPlugin);
        await viewer.addPlugin(MaterialConfiguratorPlugin);
        await viewer.addPlugin(FileTransferPlugin);
        await viewer.addPlugin(PopmotionPlugin);
        await viewer.addPlugin(GLTFDracoExportPlugin);

        const exportManager = await viewer.getPlugin(AssetExporterPlugin);
        const fileTransfer = viewer.getPlugin(FileTransferPlugin);
        const options = { autoScale: false, autoCenter: false, useRgbm: true };

        let downloadedCount = 0;

        for (const t of uploadedFiles) {
            await viewer.scene.disposeSceneModels();
            await manager.addFromPath(t, options);
            await manager.addFromPath(`${imageUrl}config_tcc.vjson`);
            await viewer.scene.setDirty({ sceneUpdate: true });
            const fileName = t.split("/")[4];
            const file = await exportManager?.exportScene({
                encrypt: false,
                compress: true
            });

            await fileTransfer.exportFile(file, fileName.replace(".3dm", '.glb'));

            downloadedCount++;
            const progress = Math.round((downloadedCount / uploadedFiles.length) * 100);
            setDownloadProgress(progress);
            setUploadedFiles([]);
        }
    };

    useEffect(() => {
        setupViewer();
    }, []);

    useEffect(() => {
        if (uploadedFiles.length > 0) {
            setViewerControls(uploadedFiles);
        }
    }, [uploadedFiles]);

    return (
        <div className="w-full max-w-6xl mx-auto px-3 py-6 sm:px-4 sm:py-8 md:px-6 md:py-10 lg:px-8 lg:py-16">
            <Card className="border-none bg-transparent shadow-none">
                <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-3xl sm:rounded-3xl bg-gradient-to-br from-luxury-50 via-white to-luxury-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] sm:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)]">
                        <div className="pointer-events-none absolute inset-0 opacity-60">
                            <div className="absolute -right-12 sm:-right-24 top-[-60px] sm:top-[-120px] h-36 w-36 sm:h-72 sm:w-72 rounded-full bg-luxury-200/50 blur-3xl"></div>
                            <div className="absolute -left-8 sm:-left-16 bottom-[20px] sm:bottom-[40px] h-40 w-40 sm:h-80 sm:w-80 rounded-full bg-luxury-300/40 blur-3xl"></div>
                        </div>

                        <div className="relative z-10 flex flex-col gap-6 sm:gap-8 p-5 sm:p-8 md:p-10 lg:p-10">
                            <section
                                onDragEnter={handleDragOver}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                className={`group relative grid gap-4 sm:gap-6 rounded-xl sm:rounded-2xl border-2 border-dashed px-5 py-8 sm:px-8 sm:py-12 md:px-12 md:py-16 transition-all duration-300 ${dragActive
                                    ? 'border-luxury-500 bg-white/70 shadow-lg shadow-luxury-300/40'
                                    : 'border-luxury-200/80 bg-white/60 hover:border-luxury-300 hover:bg-white/70'
                                    }`}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    multiple
                                    onChange={handleFileChange}
                                    className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
                                />

                                <div className="mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4">
                                    <div className={`flex h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 items-center justify-center rounded-full border border-luxury-200 bg-white/80 transition-all duration-300 ${dragActive ? 'border-luxury-400 bg-luxury-50 scale-110' : 'group-hover:scale-105'}`}>
                                        <Upload className={`h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 transition-colors duration-300 ${dragActive ? 'text-luxury-600' : 'text-luxury-500'}`} />
                                    </div>
                                    <h3 className="font-playfair text-xl sm:text-2xl md:text-3xl font-semibold text-luxury-900">
                                        Upload Your 3DM Files
                                    </h3>
                                    <p className="max-w-md text-xs sm:text-sm md:text-base text-luxury-600 leading-relaxed px-2">
                                        Drag and drop your `.3dm` files into this space or click below to browse from your device. We&apos;ll take care of the conversion magic.
                                    </p>
                                    {selectedFiles?.length === 0 && (
                                        <CommonButton
                                            variant="outline"
                                            onClick={() => fileInputRef.current?.click()}
                                            className="text-sm sm:text-base mt-2"
                                        >
                                            Choose Files
                                        </CommonButton>
                                    )}
                                </div>
                                {selectedFiles?.length > 0 && (
                                    <div className="mx-auto w-full max-w-2xl rounded-xl sm:rounded-2xl bg-white/90 p-4 sm:p-6 shadow-md backdrop-blur border border-luxury-200/50">
                                        <h4 className="text-xs font-semibold uppercase tracking-wider text-luxury-500 mb-2 sm:mb-3">
                                            Selected Files ({selectedFiles.length})
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {Array.from(selectedFiles).map((file) => (
                                                <span
                                                    key={file.name}
                                                    className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-luxury-200 bg-luxury-50/80 px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs text-luxury-700 shadow-sm hover:shadow-md transition-shadow"
                                                >
                                                    <span className="truncate max-w-[120px] sm:max-w-[160px] font-medium">{file.name}</span>
                                                    <span className="text-luxury-400 font-normal text-[10px] sm:text-xs">
                                                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                                                    </span>
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </section>

                            {(downloadProgress !== 100 && selectedFiles?.length !== 0) && (
                                <div className="flex flex-col items-center justify-between gap-4 sm:gap-6 rounded-xl sm:rounded-2xl bg-white/70 p-4 sm:p-6 md:p-8 shadow-md backdrop-blur border border-luxury-200/50 md:flex-row">
                                    <div className="text-center md:text-left space-y-1 sm:space-y-2">
                                        <p className="font-playfair text-base sm:text-lg md:text-xl font-semibold text-luxury-900">
                                            Ready to Convert
                                        </p>
                                        <p className="text-xs sm:text-sm md:text-base text-luxury-600">
                                            Kick off the conversion and we&apos;ll update you every step of the way.
                                        </p>
                                    </div>
                                    <CommonButton
                                        variant="primary"
                                        onClick={handleUpload}
                                        size="lg"
                                        className="w-full md:w-auto border-none bg-gradient-to-r from-luxury-400 to-luxury-600 shadow-lg shadow-luxury-400/40 transition hover:shadow-xl text-sm sm:text-base"
                                    >
                                        Convert to GLB
                                    </CommonButton>
                                </div>
                            )}

                            {(uploadProgress > 0 && downloadProgress === 0) && (
                                <div className="space-y-2 sm:space-y-3 rounded-xl sm:rounded-2xl bg-white/75 p-4 sm:p-6 md:p-8 shadow-md backdrop-blur border border-luxury-200/50">
                                    <div className="flex items-center justify-between">
                                        <p className="text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-wide text-luxury-500">
                                            Upload Progress
                                        </p>
                                        <span className="text-xs sm:text-sm md:text-base font-bold text-luxury-700">
                                            {uploadProgress}%
                                        </span>
                                    </div>
                                    <ProgressBar
                                        completed={uploadProgress}
                                        bgColor="#8F6BFF"
                                        baseBgColor="#E8E4FF"
                                        height="10px"
                                        isLabelVisible={false}
                                    />
                                    <p className="text-[10px] sm:text-xs md:text-sm text-luxury-600">
                                        {uploadProgress !== 100 ? 'Uploading your 3DM files…' : 'Upload complete! Preparing conversion…'}
                                    </p>
                                </div>
                            )}

                            {(uploadProgress === 100 && downloadProgress === 0) && (
                                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-r from-luxury-500/10 to-luxury-700/10 px-4 py-4 sm:px-6 sm:py-6 md:px-10 md:py-8 text-center text-xs sm:text-sm md:text-base font-medium text-luxury-700 backdrop-blur border border-luxury-300/30 shadow-inner">
                                    Converting files to `.glb` format… hang tight while we optimise your models.
                                </div>
                            )}

                            {downloadProgress > 0 && (
                                <div className="space-y-2 sm:space-y-3 rounded-xl sm:rounded-2xl bg-white/80 p-4 sm:p-6 md:p-8 shadow-md backdrop-blur border border-luxury-200/50">
                                    <div className="flex items-center justify-between">
                                        <p className="text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-wide text-luxury-500">
                                            Download Progress
                                        </p>
                                        <span className="text-xs sm:text-sm md:text-base font-bold text-luxury-700">
                                            {downloadProgress}%
                                        </span>
                                    </div>
                                    <ProgressBar
                                        completed={downloadProgress}
                                        bgColor="#1CA77C"
                                        baseBgColor="#D8F5EB"
                                        height="10px"
                                        isLabelVisible={false}
                                    />
                                    <p className="text-[10px] sm:text-xs md:text-sm text-luxury-600">
                                        Finishing touches… preparing your optimised GLB files.
                                    </p>
                                </div>
                            )}

                            <div className="rounded-xl sm:rounded-2xl bg-white/70 p-4 sm:p-6 md:p-8 shadow-md backdrop-blur border border-luxury-200/50">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
                                    <h3 className="font-playfair text-lg sm:text-xl md:text-2xl font-semibold text-luxury-900">
                                        Converted Files
                                    </h3>
                                    <span className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-luxury-400">
                                        Latest conversions
                                    </span>
                                </div>
                                <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-luxury-600">
                                    Download your newly generated GLB files instantly. Each link opens in a fresh tab.
                                </p>
                                <ul className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
                                    {uploadedFiles.length === 0 && (
                                        <li className="rounded-lg sm:rounded-xl border border-dashed border-luxury-200/80 bg-white/60 px-4 py-6 sm:px-6 sm:py-8 text-center text-xs sm:text-sm md:text-base text-luxury-400">
                                            No downloadable files yet. Run a conversion to see them here.
                                        </li>
                                    )}
                                    {/* {uploadedFiles.map((fileUrl, index) => (
                                        <li
                                            key={index}
                                            className="group flex items-center justify-between rounded-2xl border border-transparent bg-luxury-50/80 px-6 py-5 text-sm transition hover:border-luxury-200 hover:bg-white hover:shadow-md"
                                        >
                                            <a
                                                href={fileUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="truncate text-luxury-700 transition-colors group-hover:text-luxury-900"
                                            >
                                                {fileUrl}
                                            </a>
                                            <span className="text-xs uppercase tracking-widest text-luxury-400">
                                                Download
                                            </span>
                                        </li>
                                    ))} */}
                                </ul>
                            </div>

                            <div className="hidden overflow-hidden rounded-2xl sm:rounded-3xl border border-luxury-300/60 bg-luxury-950/80 p-3 sm:p-4 shadow-inner backdrop-blur">
                                <canvas
                                    id="3d-canvas"
                                    className="aspect-[3/2] w-full rounded-xl sm:rounded-2xl"
                                ></canvas>
                            </div>

                            {downloadProgress === 100 && (
                                <div className="flex justify-center pt-3 sm:pt-4">
                                    <CommonButton
                                        onClick={() => window.location.reload()}
                                        variant="primary"
                                        size="lg"
                                        className="w-full sm:w-auto bg-gradient-to-r from-luxury-500 to-luxury-700 shadow-lg shadow-luxury-500/40 transition hover:shadow-xl hover:scale-105 text-sm sm:text-base"
                                    >
                                        Convert Another Batch
                                    </CommonButton>
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default FileUpload;
