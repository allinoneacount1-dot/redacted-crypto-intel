import { useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const vertexShader = `
varying vec2 v_uv;
void main() {
  v_uv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const fragmentShader = `
precision mediump float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_colorIntensity;
uniform float u_grainStrength;
uniform float u_motionSpeed;
varying vec2 v_uv;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

vec3 createGradientEllipse(vec2 uv, vec2 center, vec2 radius, float rotation, vec3 color, float intensity) {
  float s = sin(rotation);
  float c = cos(rotation);
  vec2 rotatedUV = vec2(c * (uv.x - center.x) - s * (uv.y - center.y), s * (uv.x - center.x) + c * (uv.y - center.y));
  float d = length(rotatedUV / radius);
  float gradient = smoothstep(1.0, 0.0, d) * intensity;
  return color * gradient;
}

vec3 grain(vec2 uv, float t, float strength) {
  float g = random(uv * t);
  g = (g - 0.5) * strength;
  return vec3(g);
}

void main() {
  float aspect = u_res.x / u_res.y;
  vec2 uv = v_uv;
  uv.x *= aspect;
  float t = u_time * u_motionSpeed;
  vec3 color = vec3(0.047, 0.047, 0.047);

  vec3 warmOrange = vec3(0.957, 0.780, 0.380);
  color += createGradientEllipse(uv, vec2(0.45 * aspect + sin(t * 0.07) * 0.08, 0.42 + cos(t * 0.09) * 0.06), vec2(0.55, 0.48), sin(t * 0.05) * 0.2, warmOrange, 0.28 * u_colorIntensity);

  vec3 coolSlate = vec3(0.580, 0.600, 0.620);
  color += createGradientEllipse(uv, vec2(0.58 * aspect + cos(t * 0.06) * 0.07, 0.55 + sin(t * 0.08) * 0.05), vec2(0.42, 0.55), cos(t * 0.04) * 0.3, coolSlate, 0.22 * u_colorIntensity);

  vec3 mutedAmber = vec3(0.850, 0.700, 0.420);
  color += createGradientEllipse(uv, vec2(0.38 * aspect + cos(t * 0.08 + 1.0) * 0.06, 0.62 + sin(t * 0.07 + 2.0) * 0.04), vec2(0.38, 0.42), sin(t * 0.06 + 1.5) * 0.25, mutedAmber, 0.18 * u_colorIntensity);

  vec3 deepViolet = vec3(0.350, 0.250, 0.450);
  color += createGradientEllipse(uv, vec2(0.65 * aspect + sin(t * 0.09 + 2.0) * 0.05, 0.35 + cos(t * 0.06 + 1.0) * 0.07), vec2(0.48, 0.40), cos(t * 0.07 + 0.8) * 0.35, deepViolet, 0.16 * u_colorIntensity);

  vec3 softGreen = vec3(0.500, 0.550, 0.450);
  color += createGradientEllipse(uv, vec2(0.52 * aspect + sin(t * 0.05 + 3.0) * 0.09, 0.68 + cos(t * 0.10) * 0.06), vec2(0.52, 0.45), sin(t * 0.08 + 2.2) * 0.15, softGreen, 0.14 * u_colorIntensity);

  vec3 grainAmount = grain(v_uv * u_res, t, u_grainStrength);
  color = clamp(color + grainAmount, 0.0, 1.0);

  vec2 vigUV = v_uv - 0.5;
  float vig = 1.0 - dot(vigUV * 1.6, vigUV * 1.6);
  color *= clamp(vig, 0.0, 1.0);

  gl_FragColor = vec4(color, 1.0);
}
`;

function ShaderQuad() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const reducedMotion = useReducedMotion();

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0.0 },
      u_res: { value: new THREE.Vector2(viewport.width, viewport.height) },
      u_colorIntensity: { value: 1.0 },
      u_grainStrength: { value: 0.18 },
      u_motionSpeed: { value: reducedMotion ? 0.0 : 0.4 },
    }),
    [reducedMotion]
  );

  useEffect(() => {
    const mesh = meshRef.current;
    if (mesh) {
      const mat = mesh.material as THREE.ShaderMaterial;
      mat.uniforms.u_res.value.set(viewport.width, viewport.height);
    }
  }, [viewport.width, viewport.height]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (mesh) {
      const mat = mesh.material as THREE.ShaderMaterial;
      mat.uniforms.u_time.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

interface MoodCloudShaderProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function MoodCloudShader({ className = "", style }: MoodCloudShaderProps) {
  return (
    <div className={`${className}`} style={style}>
      <Canvas
        orthographic
        camera={{ zoom: 1, position: [0, 0, 1] }}
        style={{ width: "100%", height: "100%" }}
        gl={{ antialias: false, alpha: false }}
        dpr={[1, 1.5]}
      >
        <ShaderQuad />
      </Canvas>
    </div>
  );
}
