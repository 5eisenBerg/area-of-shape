import React, { useState } from "react";
import "./App.css";

export default function ShapeAreaCalculator() {
  const [shape, setShape] = useState("");
  const [dimensions, setDimensions] = useState({});
  const [area, setArea] = useState(null);

  const handleDimensionChange = (e) => {
    setDimensions({
      ...dimensions,
      [e.target.name]: Number(e.target.value),
    });
  };

  const calculateArea = () => {
    let result = 0;

    switch (shape) {
      case "circle":
        result = Math.PI * Math.pow(dimensions.radius || 0, 2);
        break;
      case "rectangle":
        result = (dimensions.length || 0) * (dimensions.width || 0);
        break;
      case "square":
        result = Math.pow(dimensions.side || 0, 2);
        break;
      case "triangle":
        result = 0.5 * (dimensions.base || 0) * (dimensions.height || 0);
        break;
      case "parallelogram":
        result = (dimensions.base || 0) * (dimensions.height || 0);
        break;
      case "trapezium":
        result =
          0.5 *
          ((dimensions.base1 || 0) + (dimensions.base2 || 0)) *
          (dimensions.height || 0);
        break;
      case "ellipse":
        result = Math.PI * (dimensions.a || 0) * (dimensions.b || 0);
        break;
      case "rhombus":
        result = 0.5 * (dimensions.d1 || 0) * (dimensions.d2 || 0);
        break;
      case "sector":
        result =
          ((dimensions.angle || 0) / 360) *
          Math.PI *
          Math.pow(dimensions.radius || 0, 2);
        break;
      default:
        result = 0;
    }

    setArea(result);
  };

  return (
    <div className="main-container">
      <div className="container">
        <h2>Shape Area Calculator</h2>

        {/* Step 1: Select Shape */}
        <label htmlFor="shape">Choose a Shape:</label>
        <select
          id="shape"
          value={shape}
          onChange={(e) => {
            setShape(e.target.value);
            setDimensions({});
            setArea(null);
          }}
        >
          <option value="">-- Select a Shape --</option>
          <option value="circle">Circle</option>
          <option value="rectangle">Rectangle</option>
          <option value="square">Square</option>
          <option value="triangle">Triangle</option>
          <option value="parallelogram">Parallelogram</option>
          <option value="trapezium">Trapezium</option>
          <option value="ellipse">Ellipse</option>
          <option value="rhombus">Rhombus</option>
          <option value="sector">Sector of Circle</option>
        </select>

        {/* Step 2: Ask for Dimensions */}
        {shape === "circle" && (
          <label>
            Enter Radius:
            <input
              type="number"
              name="radius"
              value={dimensions.radius || ""}
              onChange={handleDimensionChange}
              placeholder="Radius"
            />
          </label>
        )}
        {shape === "rectangle" && (
          <>
            <label>
              Enter Length:
              <input
                type="number"
                name="length"
                value={dimensions.length || ""}
                onChange={handleDimensionChange}
                placeholder="Length"
              />
            </label>
            <label>
              Enter Width:
              <input
                type="number"
                name="width"
                value={dimensions.width || ""}
                onChange={handleDimensionChange}
                placeholder="Width"
              />
            </label>
          </>
        )}
        {shape === "square" && (
          <label>
            Enter Side:
            <input
              type="number"
              name="side"
              value={dimensions.side || ""}
              onChange={handleDimensionChange}
              placeholder="Side"
            />
          </label>
        )}
        {shape === "triangle" && (
          <>
            <label>
              Enter Base:
              <input
                type="number"
                name="base"
                value={dimensions.base || ""}
                onChange={handleDimensionChange}
                placeholder="Base"
              />
            </label>
            <label>
              Enter Height:
              <input
                type="number"
                name="height"
                value={dimensions.height || ""}
                onChange={handleDimensionChange}
                placeholder="Height"
              />
            </label>
          </>
        )}
        {shape === "parallelogram" && (
          <>
            <label>
              Enter Base:
              <input
                type="number"
                name="base"
                value={dimensions.base || ""}
                onChange={handleDimensionChange}
                placeholder="Base"
              />
            </label>
            <label>
              Enter Height:
              <input
                type="number"
                name="height"
                value={dimensions.height || ""}
                onChange={handleDimensionChange}
                placeholder="Height"
              />
            </label>
          </>
        )}
        {shape === "trapezium" && (
          <>
            <label>
              Enter Base 1:
              <input
                type="number"
                name="base1"
                value={dimensions.base1 || ""}
                onChange={handleDimensionChange}
                placeholder="Base 1"
              />
            </label>
            <label>
              Enter Base 2:
              <input
                type="number"
                name="base2"
                value={dimensions.base2 || ""}
                onChange={handleDimensionChange}
                placeholder="Base 2"
              />
            </label>
            <label>
              Enter Height:
              <input
                type="number"
                name="height"
                value={dimensions.height || ""}
                onChange={handleDimensionChange}
                placeholder="Height"
              />
            </label>
          </>
        )}
        {shape === "ellipse" && (
          <>
            <label>
              Enter Semi-Major Axis (a):
              <input
                type="number"
                name="a"
                value={dimensions.a || ""}
                onChange={handleDimensionChange}
                placeholder="a"
              />
            </label>
            <label>
              Enter Semi-Minor Axis (b):
              <input
                type="number"
                name="b"
                value={dimensions.b || ""}
                onChange={handleDimensionChange}
                placeholder="b"
              />
            </label>
          </>
        )}
        {shape === "rhombus" && (
          <>
            <label>
              Enter Diagonal 1:
              <input
                type="number"
                name="d1"
                value={dimensions.d1 || ""}
                onChange={handleDimensionChange}
                placeholder="d1"
              />
            </label>
            <label>
              Enter Diagonal 2:
              <input
                type="number"
                name="d2"
                value={dimensions.d2 || ""}
                onChange={handleDimensionChange}
                placeholder="d2"
              />
            </label>
          </>
        )}
        {shape === "sector" && (
          <>
            <label>
              Enter Radius:
              <input
                type="number"
                name="radius"
                value={dimensions.radius || ""}
                onChange={handleDimensionChange}
                placeholder="Radius"
              />
            </label>
            <label>
              Enter Angle (in degrees):
              <input
                type="number"
                name="angle"
                value={dimensions.angle || ""}
                onChange={handleDimensionChange}
                placeholder="Angle"
              />
            </label>
          </>
        )}

        {/* Step 3: Calculate Button */}
        {shape && <button onClick={calculateArea}>Calculate Area</button>}

        {/* Step 4: Result */}
        {area !== null && (
          <p className="result">
            Area of {shape}: <strong>{area.toFixed(2)}</strong>
          </p>
        )}
      </div>
    </div>
  );
}
