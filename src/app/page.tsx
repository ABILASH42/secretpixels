"use client";
import { useState } from "react";
import { Loader2 } from "lucide-react"; 

export default function StegoApp() {
  const [activeTab, setActiveTab] = useState<"encode" | "decode">("encode");
  const [image, setImage] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [encodedImage, setEncodedImage] = useState<string | null>(null);
  const [decodedMessage, setDecodedMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const encodeMessage = () => {
    if (!image || !message)
      return alert("Please upload an image and enter a message!");
    setLoading(true);

    const img = new Image();
    img.src = image;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d")!;
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      const binaryMsg =
        message
          .split("")
          .map((ch) => ch.charCodeAt(0).toString(2).padStart(8, "0"))
          .join("") + "00000000";

      for (let i = 0; i < binaryMsg.length && i < data.length; i++) {
        data[i] = (data[i] & 0xfe) | parseInt(binaryMsg[i]);
      }

      ctx.putImageData(imageData, 0, 0);
      const encoded = canvas.toDataURL();
      setEncodedImage(encoded);
      setImage(encoded);
      setLoading(false);
    };
  };

  const decodeMessage = () => {
    if (!image) return alert("Please upload an image to decode!");
    setLoading(true);

    const img = new Image();
    img.src = image;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d")!;
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let binaryMsg = "";
      for (let i = 0; i < data.length; i++) {
        binaryMsg += (data[i] & 1).toString();
      }

      const chars = binaryMsg.match(/.{1,8}/g);
      if (!chars) return;
      let msg = "";
      for (let byte of chars) {
        const charCode = parseInt(byte, 2);
        if (charCode === 0) break;
        msg += String.fromCharCode(charCode);
      }

      setDecodedMessage(msg);
      setLoading(false);
    };
  };

  return (
    <div className="min-h-screen  text-white flex flex-col items-center p-8">
      <h1 className="text-5xl font-bold text-blue-700 mb-10">Steganography App</h1>

      <div className="flex space-x-4 mb-6 bg-gray-900 rounded-full p-2 shadow-lg">
        <button
          onClick={() => setActiveTab("encode")}
          className={`px-6 py-2 rounded-full font-semibold ${
            activeTab === "encode"
              ? "bg-blue-700"
              : ""
          }`}
        >
          Encode 
        </button>
        <button
          onClick={() => setActiveTab("decode")}
          className={`px-6 py-2 rounded-full font-semibold  ${
            activeTab === "decode"
              ? "bg-green-800 shadow-md"
              : ""
          }`}
        >
          Decode 
        </button>
      </div>

      <div className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md space-y-6 ">
        <div className="flex flex-col items-center space-y-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 
                       file:text-sm file:font-semibold file:bg-blue-500 file:text-white
                        cursor-pointer"
          />

          {image && (
            <img
              src={image}
              alt="preview"
              className="rounded-xl shadow-lg border border-gray-600 w-64 mt-2"
            />
          )}
        </div>

        {activeTab === "encode" && (
          <>
            <textarea
              placeholder="Enter your secret message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full h-28  rounded-xl p-4 border border-gray-700 text-white "
            />
            <button
              onClick={encodeMessage}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 w-full py-3 rounded-full font-semibold flex justify-center items-center space-x-2 transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Encoding...</span>
                </>
              ) : (
                "Encode "
              )}
            </button>

            {encodedImage && !loading && (
              <div className="flex flex-col items-center space-y-3 mt-6">
                <h3 className="text-lg text-blue-300 font-semibold">
                  Encoded Image:
                </h3>
                <img
                  src={encodedImage}
                  alt="encoded"
                  className="rounded-xl shadow-lg border border-gray-700 w-64"
                />
                <a
                  href={encodedImage}
                  download="encoded.png"
                  className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-full font-medium"
                >
                  Download Image
                </a>
              </div>
            )}
          </>
        )}

        {activeTab === "decode" && (
          <>
            <button
              onClick={decodeMessage}
              disabled={loading}
              className="bg-green-600  w-full py-3 rounded-full font-semibold flex justify-center items-center space-x-2 "
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Decoding...</span>
                </>
              ) : (
                "Decode "
              )}
            </button>

            {decodedMessage && !loading && (
              <div className="flex flex-col items-center space-y-3 mt-6">
                <h3 className="text-lg text-green-300 font-semibold">
                  Decoded Message:
                </h3>
                <p className="bg-gray-200 text-gray-900 rounded-xl px-6 py-3 text-center w-full wrap-break-words">
                  {decodedMessage}
                </p>
              </div>
            )}
          </>
        )}
      </div>

     
    </div>
  );
}
