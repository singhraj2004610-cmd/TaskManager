import { useEffect, useState } from "react";
import {
  getLandingPageContent,
  updateLandingPageContent,
  uploadHeroImage,
} from "../services/api";

function LandingPageEditor() {
  const [content, setContent] = useState({
    // Hero
    heroBadge: "",
    heroHeading: "",
    heroDescription: "",
    heroImageUrl: "",
    heroPrimaryButtonText: "",
    heroSecondaryButtonText: "",

    // Features
    featuresBadge: "",
    featuresHeading: "",
    featuresDescription: "",

    feature1Icon: "",
    feature1Title: "",
    feature1Description: "",

    feature2Icon: "",
    feature2Title: "",
    feature2Description: "",

    feature3Icon: "",
    feature3Title: "",
    feature3Description: "",

    feature4Icon: "",
    feature4Title: "",
    feature4Description: "",

    // How It Works
    howItWorksBadge: "",
    howItWorksHeading: "",
    howItWorksDescription: "",

    step1Title: "",
    step1Description: "",
    step2Title: "",
    step2Description: "",
    step3Title: "",
    step3Description: "",

    // Dashboard Preview
    dashboardBadge: "",
    dashboardHeading: "",
    dashboardDescription: "",
    dashboardTitle: "",
    dashboardWelcomeText: "",
    dashboardTagText: "",

    totalTasksLabel: "",
    totalTasksValue: "",
    completedTasksLabel: "",
    completedTasksValue: "",
    pendingTasksLabel: "",
    pendingTasksValue: "",

    recentTasksHeading: "",

    recentTask1Title: "",
    recentTask1Description: "",
    recentTask1Status: "",

    recentTask2Title: "",
    recentTask2Description: "",
    recentTask2Status: "",

    recentTask3Title: "",
    recentTask3Description: "",
    recentTask3Status: "",

    // CTA
    ctaHeading: "",
    ctaDescription: "",
    ctaButtonText: "",
    ctaFooterText: "",
  });

  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  // Image upload states
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    async function fetchContent() {
      try {
        const data = await getLandingPageContent();
        setContent(data);
     } catch (error) {
  setError(error.message);
  setLoadFailed(true);
} finally {
        setLoading(false);
      }
    }

    fetchContent();
  }, []);

  // Create and clean up image preview
  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedImage);
    setPreviewUrl(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedImage]);

  function handleChange(event) {
    const { name, value } = event.target;

    setContent((previousContent) => ({
      ...previousContent,
      [name]: value,
    }));
  }

  function handleImageChange(event) {
    const image = event.target.files[0];

    if (!image) return;

    setError("");
    setSuccess("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(image.type)) {
      setError("Please select a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (image.size > 5 * 1024 * 1024) {
      setError("Image size cannot exceed 5 MB.");
      event.target.value = "";
      return;
    }

    setSelectedImage(image);
  }

  async function handleImageUpload() {
    if (!selectedImage) {
      setError("Please select an image first.");
      return;
    }

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      const result = await uploadHeroImage(selectedImage, token);

      setContent((previousContent) => ({
        ...previousContent,
        heroImageUrl: result.imageUrl,
      }));

      setSelectedImage(null);

      setSuccess(
        "Hero image uploaded successfully! Click Save Changes to publish it.",
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      await updateLandingPageContent(content, token);

      setSuccess("Landing page content saved successfully!");
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="p-6">Loading CMS content...</p>;
  }

  const savedImageUrl = content.heroImageUrl
    ? content.heroImageUrl.startsWith("http")
      ? content.heroImageUrl
      : `http://localhost:5104${content.heroImageUrl}`
    : "";

  const displayedImage = previewUrl || savedImageUrl;

  return (
    <div className="p-6">
      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Landing Page CMS
      </h1>

      <div id="hero" className="scroll-mt-6 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-6 text-xl font-semibold text-gray-800">
          Hero Section
        </h2>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block font-medium">Hero Badge</label>
            <input
              name="heroBadge"
              value={content.heroBadge}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Main Heading</label>
            <input
              name="heroHeading"
              value={content.heroHeading}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Description</label>
            <textarea
              name="heroDescription"
              value={content.heroDescription}
              onChange={handleChange}
              rows="4"
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          {/* Hero Image Upload */}
          <div>
            <label className="mb-2 block font-medium">Hero Image</label>

            {displayedImage && (
              <img
                src={displayedImage}
                alt="Hero preview"
                className="mb-4 h-48 w-full rounded-lg border object-contain sm:w-80"
              />
            )}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="block w-full rounded-lg border p-3"
            />
disabled={uploading || saving}
            <p className="mt-2 text-sm text-gray-500">
              JPG, PNG, or WebP. Maximum size: 5 MB.
            </p>

            {selectedImage && (
              <button
                type="button"
                onClick={handleImageUpload}
                disabled={uploading || saving}
                className="mt-3 rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {uploading ? "Uploading..." : "Upload Image"}
              </button>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium">Hero Image URL</label>
            <input
              name="heroImageUrl"
              value={content.heroImageUrl}
              onChange={handleChange}
              placeholder="Image URL or uploaded image path"
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Primary Button Text
            </label>
            <input
              name="heroPrimaryButtonText"
              value={content.heroPrimaryButtonText}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Secondary Button Text
            </label>
            <input
              name="heroSecondaryButtonText"
              value={content.heroSecondaryButtonText}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div
        id="features"
        className="mt-6 scroll-mt-6 rounded-xl bg-white p-6 shadow"
      >
        <h2 className="mb-6 text-xl font-semibold text-gray-800">
          Features Section
        </h2>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block font-medium">Section Badge</label>
            <input
              name="featuresBadge"
              value={content.featuresBadge}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Main Heading</label>
            <input
              name="featuresHeading"
              value={content.featuresHeading}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Description</label>
            <textarea
              name="featuresDescription"
              value={content.featuresDescription}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          {/* Feature Cards */}
          {[1, 2, 3, 4].map((number) => (
            <div key={number} className="rounded-lg border border-gray-200 p-4">
              <h3 className="mb-4 font-semibold text-gray-700">
                Feature {number}
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block font-medium">Icon (Emoji)</label>
                  <input
                    name={`feature${number}Icon`}
                    value={content[`feature${number}Icon`]}
                    onChange={handleChange}
                    placeholder="Example: 📋"
                    className="w-full rounded-lg border px-4 py-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium">Title</label>
                  <input
                    name={`feature${number}Title`}
                    value={content[`feature${number}Title`]}
                    onChange={handleChange}
                    className="w-full rounded-lg border px-4 py-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium">Description</label>
                  <textarea
                    name={`feature${number}Description`}
                    value={content[`feature${number}Description`]}
                    onChange={handleChange}
                    rows="3"
                    className="w-full rounded-lg border px-4 py-3"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div
        id="how-it-works"
        className="mt-6 scroll-mt-6 rounded-xl bg-white p-6 shadow"
      >
        <h2 className="mb-6 text-xl font-semibold text-gray-800">
          How It Works Section
        </h2>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block font-medium">Section Badge</label>
            <input
              name="howItWorksBadge"
              value={content.howItWorksBadge}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Main Heading</label>
            <input
              name="howItWorksHeading"
              value={content.howItWorksHeading}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Description</label>
            <textarea
              name="howItWorksDescription"
              value={content.howItWorksDescription}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          {[1, 2, 3].map((number) => (
            <div key={number} className="rounded-lg border border-gray-200 p-4">
              <h3 className="mb-4 font-semibold text-gray-700">
                Step {number}
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block font-medium">Step Title</label>
                  <input
                    name={`step${number}Title`}
                    value={content[`step${number}Title`]}
                    onChange={handleChange}
                    className="w-full rounded-lg border px-4 py-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium">
                    Step Description
                  </label>
                  <textarea
                    name={`step${number}Description`}
                    value={content[`step${number}Description`]}
                    onChange={handleChange}
                    rows="3"
                    className="w-full rounded-lg border px-4 py-3"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

            {/* Dashboard Preview Section */}
      <div
        id="dashboard-preview"
        className="mt-6 scroll-mt-6 rounded-xl bg-white p-6 shadow"
      >
        <h2 className="mb-6 text-xl font-semibold text-gray-800">
          Dashboard Preview Section
        </h2>

        <div className="space-y-5">
          {[
            ["dashboardBadge", "Section Badge"],
            ["dashboardHeading", "Main Heading"],
            ["dashboardDescription", "Description"],
            ["dashboardTitle", "Dashboard Title"],
            ["dashboardWelcomeText", "Welcome Text"],
            ["dashboardTagText", "Dashboard Tag Text"],
            ["totalTasksLabel", "Total Tasks Label"],
            ["totalTasksValue", "Total Tasks Value"],
            ["completedTasksLabel", "Completed Tasks Label"],
            ["completedTasksValue", "Completed Tasks Value"],
            ["pendingTasksLabel", "Pending Tasks Label"],
            ["pendingTasksValue", "Pending Tasks Value"],
            ["recentTasksHeading", "Recent Tasks Heading"],
          ].map(([name, label]) => (
            <div key={name}>
              <label className="mb-2 block font-medium">{label}</label>
              <input
                name={name}
                value={content[name]}
                onChange={handleChange}
                className="w-full rounded-lg border px-4 py-3"
              />
            </div>
          ))}

          {[1, 2, 3].map((number) => (
            <div key={number} className="rounded-lg border border-gray-200 p-4">
              <h3 className="mb-4 font-semibold text-gray-700">
                Recent Task {number}
              </h3>

              <div className="space-y-4">
                {[
                  [`recentTask${number}Title`, "Task Title"],
                  [`recentTask${number}Description`, "Task Description"],
                  [`recentTask${number}Status`, "Task Status"],
                ].map(([name, label]) => (
                  <div key={name}>
                    <label className="mb-2 block font-medium">{label}</label>
                    <input
                      name={name}
                      value={content[name]}
                      onChange={handleChange}
                      className="w-full rounded-lg border px-4 py-3"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

            {/* CTA Section */}
      <div
        id="cta"
        className="mt-6 scroll-mt-6 rounded-xl bg-white p-6 shadow"
      >
        <h2 className="mb-6 text-xl font-semibold text-gray-800">
          Call to Action Section
        </h2>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block font-medium">Main Heading</label>
            <input
              name="ctaHeading"
              value={content.ctaHeading}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Description</label>
            <textarea
              name="ctaDescription"
              value={content.ctaDescription}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Button Text</label>
            <input
              name="ctaButtonText"
              value={content.ctaButtonText}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Footer Text</label>
            <input
              name="ctaFooterText"
              value={content.ctaFooterText}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>
        </div>
      </div>

      {/* Success and Error Messages */}
      {success && <p className="mt-4 text-sm text-green-600">{success}</p>}

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || uploading || loadFailed}
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

export default LandingPageEditor;
