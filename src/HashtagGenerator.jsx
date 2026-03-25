import React, { useState } from "react";
import "./HashtagGenerator.css";
import locations from "./data/location";
import platforms from "./platforms";

function HashtagGenerator() {
  const [post, setPost] = useState("");
  const [platform, setPlatform] = useState("LinkedIn");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Chennai");
  const [industry, setIndustry] = useState("IT");
  const [count, setCount] = useState("5");

  const [hashtags, setHashtags] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

 const generate = async () => {
  if (!post) {
    alert("Enter post content");
    return;
  }

  try {
    const response = await fetch("https://gaints-hash-api.onrender.com/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        post,
        platform,
        state,
        district,
        industry,
        count,
      }),
    });

    const data = await response.json();

    if (data.error) {
      alert(data.error);
      return;
    }

    setHashtags(data.hashtags);
    setCaption(data.caption);
  } catch (error) {
    console.log(error);
    alert("Server error");
  }
};

  const copyHashtags = () => {
    navigator.clipboard.writeText(hashtags);
    alert("Hashtags copied!");
  };

  const copyCaption = () => {
    navigator.clipboard.writeText(caption);
    alert("Caption copied!");
  };

  return (
    <div className="box">
      <h2 className="title">GIANTS HASH</h2>
      <p className="subtitle">AI POWERED HASHTAG & CAPTION GENERATOR</p>

      {/* Post Input */}
      <textarea
        className="textarea"
        placeholder="Enter your post content..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      {/* Dropdowns */}
      <div className="row">
        {/* Platform */}
        <select
          className="select"
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
        >
          {platforms.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>

        {/* State */}
        <select
          className="select"
          value={state}
          onChange={(e) => {
            setState(e.target.value);
            setDistrict(locations[e.target.value][0]);
          }}
        >
          {Object.keys(locations).map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        {/* District */}
        <select
          className="select"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        >
          {locations[state].map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>

        {/* Industry */}
        <select
          className="select"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
        >
          <option>IT</option>
          <option>Marketing</option>
          <option>Finance</option>
          <option>Healthcare</option>
          <option>Education</option>
        </select>

        {/* Count */}
        <select
          className="select"
          value={count}
          onChange={(e) => setCount(e.target.value)}
        >
          <option>5</option>
          <option>10</option>
        </select>
      </div>

      {/* Generate Button */}
      <button className="generate" onClick={generate}>
        {loading ? "Generating..." : "Generate Hashtags & Caption"}
      </button>

      {/* Output */}
      <div className="output">
        <h3>Hashtags</h3>
        <p className="result-text">{hashtags}</p>
        <button className="copy-btn" onClick={copyHashtags}>
          Copy Hashtags
        </button>

        <h3>Caption</h3>
        <p className="result-text">{caption}</p>
        <button className="copy-btn" onClick={copyCaption}>
          Copy Caption
        </button>
      </div>
    </div>
  );
}

export default HashtagGenerator;