import { useContext, useRef, useState } from "react";
import "./sell.css";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { storage } from "../lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import DataContext from "../dataContext/DataContext";
import { SiTicktick } from "react-icons/si";
import { CgProfile } from "react-icons/cg";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 600;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const scale = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.75);
        URL.revokeObjectURL(objectUrl);
        resolve(dataUrl);
      } catch {
        URL.revokeObjectURL(objectUrl);
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    };
    img.src = objectUrl;
  });
}

async function uploadImageWithFallback(file) {
  try {
    const storageRef = ref(storage, `files/${Date.now()}_${file.name}`);
    const uploadTask = (async () => {
      const snapshot = await uploadBytes(storageRef, file);
      return await getDownloadURL(snapshot.ref);
    })();
    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Firebase upload timed out")), 6000)
    );
    return await Promise.race([uploadTask, timeout]);
  } catch (error) {
    console.warn("Firebase upload unavailable, using inline image fallback:", error);
    return await fileToDataUrl(file);
  }
}

const Sell = () => {
  const [submitError, setSubmitError] = useState("");
  const { userID, token, user, userEmail, userName, userMobile } = useContext(DataContext);
  const navigate = useNavigate();
  const dilogref = useRef(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();

  const materialPresets = [
    "Plastic Scrap (PET, HDPE, LDPE)",
    "Metal & Steel (Iron, Copper, Brass)",
    "Paper & Cardboard (Kraft, Newsprint)",
    "Glass Waste (Clear & Colored)",
    "E-Waste (Circuit & Electronics)",
  ];

  const onSubmit = async (data) => {
    setSubmitError("");
    const file = data.file?.[0];
    if (!file) {
      setSubmitError("Please choose a file first.");
      return;
    }

    try {
      const imageUrl = await uploadImageWithFallback(file);
      const dbres = await fetch(`${API_BASE}/api/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          type: data.type,
          description: data.description,
          location: data.location,
          quantity: data.quantity,
          imageUrl,
          email: userEmail,
          username: userName,
          mobialNum: userMobile,
          sellerId: userID,
        }),
      });

      const dbjson = await dbres.json();
      if (dbres.ok && dbjson.messege === "added") {
        reset();
        dilogref.current?.showModal();
      } else {
        setSubmitError(dbjson.error || "Something went wrong while saving material.");
      }
    } catch (error) {
      console.error("Error submitting material:", error);
      setSubmitError("Unable to connect to the server. Please try again.");
    }
  };

  return (
    <>
      <div className="nav-sell ">
        <div className="nav">
          <div
            className="logo"
            onClick={() => {
              navigate("/");
            }}
          >
            <img src="/pixelcut-export.jpeg" alt="logo" />
            <p>RECYCLE RALLY</p>
          </div>
          <div className="items">
            <a onClick={() => navigate("/")}>Home</a>
            <a onClick={() => navigate("/buy")}>Buy</a>
            <a onClick={() => navigate("/blog")}>Blog</a>
            <a onClick={() => navigate("/MapWithSearch")}>Map</a>

            {user ? (
              <div className="profile">
                <CgProfile
                  onClick={() => {
                    navigate("/profile");
                  }}
                />
              </div>
            ) : (
              <>
                <button
                  onClick={() => {
                    navigate("/login");
                  }}
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    navigate("/sign");
                  }}
                >
                  Signup
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="sell-feild">
        <div className="sell-text">
          <div className="main-text-sce">
            <h3>get the best price for your bulk plastic</h3>
            <h1>Sell Your Plastic Material</h1>

            <p>
              WasteTrade makes it easier than ever to sell waste commodities for
              the best prices to the most sustainable reprocessors.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button type="button" className="btn-primary" onClick={() => navigate("/buy")}>
                Browse Materials
              </button>
              <button type="button" className="btn-secondary" onClick={() => navigate("/")}>
                Back to Home
              </button>
            </div>
            <img src="/pixelcut-export.jpeg" alt="logo" />
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <p>Fill the details</p>
          <div className="sell-presets">
            {materialPresets.map((preset) => (
              <button
                key={preset}
                type="button"
                className="sell-preset-btn"
                onClick={() => setValue("type", preset, { shouldValidate: true })}
              >
                {preset.split(" (")[0]}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Material Type"
            {...register("type", {
              required: "Material type is required",
              minLength: { value: 2, message: "Material type must be at least 2 characters" },
              maxLength: { value: 80, message: "Material type must be under 80 characters" },
            })}
          />
          {errors.type && <p className="err-msg"> {errors.type.message}</p>}

          <input
            type="text"
            placeholder="Quantity (e.g. 50 kg)"
            {...register("quantity", {
              required: "Quantity is required",
              pattern: {
                value: /^[0-9]+(\.[0-9]+)?(\s?(kg|g|ton|tons|tonne|tonnes|lbs))?$/i,
                message: "Enter a valid quantity (e.g. 50 or 50 kg)",
              },
            })}
          />
          {errors.quantity && (
            <p className="err-msg"> {errors.quantity.message}</p>
          )}

          <input
            type="text"
            placeholder="Location (City / Area)"
            {...register("location", {
              required: "Location is required",
              minLength: { value: 3, message: "Location must be at least 3 characters" },
              maxLength: { value: 100, message: "Location must be under 100 characters" },
            })}
          />
          {errors.location && (
            <p className="err-msg"> {errors.location.message}</p>
          )}

          <input
            type="file"
            accept="image/*"
            {...register("file", {
              required: "Material image is required",
              validate: {
                isImage: (files) =>
                  !files?.[0] || files[0].type.startsWith("image/") || "Only image files are allowed",
                maxSize: (files) =>
                  !files?.[0] || files[0].size <= 5 * 1024 * 1024 || "Image must be under 5 MB",
              },
            })}
          />
          {errors.file && <p className="err-msg"> {errors.file.message}</p>}

          <textarea
            placeholder="Description (min 10 characters)"
            {...register("description", {
              required: "Description is required",
              minLength: { value: 10, message: "Description must be at least 10 characters" },
              maxLength: { value: 500, message: "Description must be under 500 characters" },
            })}
          ></textarea>
          {errors.description && (
            <p className="err-msg"> {errors.description.message}</p>
          )}

          {submitError && <p className="err-msg">{submitError}</p>}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Loading.." : "Submit"}
          </button>

          {errors.root && <p className="err-msg"> {errors.root.message}</p>}
        </form>
      </div>
      <dialog ref={dilogref} className="app-dialog">
        <div className="dialog-icon-circle">
          <SiTicktick />
        </div>
        <h3>Product Added Successfully</h3>
        <p>Your recyclable material listing is now live in the marketplace.</p>
        <div className="dialog-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              dilogref.current?.close();
            }}
          >
            OK
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              dilogref.current?.close();
              navigate("/buy");
            }}
          >
            View in Buy
          </button>
        </div>
      </dialog>
    </>
  );
};

export default Sell;
