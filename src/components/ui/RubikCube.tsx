import { motion } from "framer-motion";

/**
 * Premium animated 3D Rubik-style cube built with pure CSS 3D transforms.
 * Continuously floats and rotates. Layered glow blends with the burgundy bg.
 */

const SIZE = 70; // px per cubelet
const GAP = 4;
const STEP = SIZE + GAP;

const faces: { transform: string }[] = [
  { transform: `rotateY(0deg) translateZ(${SIZE / 2}px)` },
  { transform: `rotateY(180deg) translateZ(${SIZE / 2}px)` },
  { transform: `rotateY(90deg) translateZ(${SIZE / 2}px)` },
  { transform: `rotateY(-90deg) translateZ(${SIZE / 2}px)` },
  { transform: `rotateX(90deg) translateZ(${SIZE / 2}px)` },
  { transform: `rotateX(-90deg) translateZ(${SIZE / 2}px)` },
];

function Cubelet({ x, y, z }: { x: number; y: number; z: number }) {
  return (
    <div
      className="absolute"
      style={{
        width: SIZE,
        height: SIZE,
        transformStyle: "preserve-3d",
        transform: `translate3d(${x * STEP}px, ${y * STEP}px, ${z * STEP}px)`,
        left: "50%",
        top: "50%",
        marginLeft: -SIZE / 2,
        marginTop: -SIZE / 2,
      }}
    >
      {faces.map((f, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            transform: f.transform,
            background:
              "linear-gradient(135deg, oklch(0.22 0.05 350 / 0.95), oklch(0.10 0.03 350 / 0.95))",
            border: "1px solid oklch(1 0 0 / 0.10)",
            boxShadow:
              "inset 0 0 24px oklch(0 0 0 / 0.6), inset 0 1px 0 oklch(1 0 0 / 0.08)",
            borderRadius: 6,
            backfaceVisibility: "hidden",
          }}
        />
      ))}
    </div>
  );
}

export function RubikCube() {
  const cubelets: { x: number; y: number; z: number }[] = [];
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) cubelets.push({ x, y, z });

  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      style={{ perspective: 1400 }}
    >
      {/* Soft ambient glow behind cube */}
      <div
        aria-hidden
        className="absolute h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.5 0.22 350 / 0.35), transparent 65%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
        style={{ width: STEP * 3, height: STEP * 3 }}
      >
        {/* Floating wrapper */}
        <motion.div
          className="h-full w-full"
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Continuous 3D rotation */}
          <motion.div
            className="relative h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
            animate={{
              rotateX: [15, 25, 15, 5, 15],
              rotateY: [0, 90, 180, 270, 360],
              rotateZ: [0, 4, 0, -4, 0],
            }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          >
            {cubelets.map((c, i) => (
              <Cubelet key={i} {...c} />
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom reflection */}
      <div
        aria-hidden
        className="absolute bottom-[10%] h-10 w-72 rounded-[50%] blur-2xl"
        style={{ background: "oklch(0 0 0 / 0.55)" }}
      />
    </div>
  );
}
