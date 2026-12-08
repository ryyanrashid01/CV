import { PaperTexture } from "@paper-design/shaders-react";

// Newsprint, kept quiet. The stock should be felt, not seen: enough grain and
// fibre to sit under the ink, not so much that it competes with the type.
const tones = {
  light: { back: "#e9e1ce", paper: "#e9e1ce", shadow: "#a2947a" },
  dark: { back: "#16140f", paper: "#16140f", shadow: "#564e40" },
};

export default function PaperShader({ theme }) {
  const tone = tones[theme] || tones.light;
  return (
    <div className="paper-shader" aria-hidden="true">
      <PaperTexture
        width="100%"
        height="100%"
        colorBack={tone.back}
        colorPaper={tone.paper}
        colorShadow={tone.shadow}
        scale={1.3}
        seed={7}
        angle={300}
        roughness={0.26}
        roughnessSize={0.3}
        roughnessRows={0.25}
        fiber={0.24}
        fiberSize={0.4}
        drops={0.08}
        folds={0.1}
        foldSizeX={1}
        foldSizeY={1}
        foldOffsetX={0}
        foldOffsetY={0}
        wrinkles={0.1}
        wrinkleSize={0.7}
        crumples={0}
        crumpleCount={6}
        fit="cover"
        minPixelRatio={1}
        maxPixelCount={4000000}
      />
    </div>
  );
}
