import { motion } from "motion/react";
import { type ReactNode, Children, useRef, useEffect, useState } from "react";

interface TreeNodeProps {
  label: string;
  onClick: () => void;
  level?: number;
  children?: ReactNode;
}

export function TreeNode({ label, onClick, level = 0, children }: TreeNodeProps) {
  const childrenArray = Children.toArray(children);
  const hasChildren = childrenArray.length > 0;
  const containerRef = useRef<HTMLDivElement>(null);
  const [childPositions, setChildPositions] = useState<number[]>([]);

  useEffect(() => {
    if (!hasChildren || !containerRef.current) return;

    const updatePositions = () => {
      const container = containerRef.current!;
      const containerRect = container.getBoundingClientRect();

      // 直接の子要素（.tree-child）の最初のボタンのみを取得
      const childWrappers = Array.from(container.querySelectorAll(':scope > .tree-child'));

      const positions = childWrappers
        .map((wrapper) => {
          // 各ラッパー内の最初のボタンを取得
          const button = wrapper.querySelector('button');
          if (button) {
            const buttonRect = button.getBoundingClientRect();
            return buttonRect.left + buttonRect.width / 2 - containerRect.left;
          }
          return null;
        })
        .filter((pos): pos is number => pos !== null);

      setChildPositions(positions);
    };

    // 少し遅延させて DOM が完全に描画されてから計算
    const timer = setTimeout(updatePositions, 100);
    window.addEventListener('resize', updatePositions);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updatePositions);
    };
  }, [hasChildren, children]);

  return (
    <div className="flex flex-col items-center relative">
      <motion.button
        onClick={onClick}
        className="px-6 py-3 bg-white border-2 border-gray-300 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer relative z-10"
        whileHover={{ scale: 1.05, backgroundColor: "#EFF6FF", borderColor: "#93C5FD" }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="font-bold text-gray-900">{label}</span>
      </motion.button>

      {hasChildren && (
        <div className="flex flex-col items-center">
          {/* 親ノードからの垂直線 */}
          <div className="w-0.5 h-12 bg-gray-400 mt-4" />

          {/* 子ノードコンテナ */}
          <div ref={containerRef} className="flex gap-12 items-start relative pt-12">
            {/* SVGで樹形図の線を描画 */}
            {childPositions.length > 0 && (
              <svg
                className="absolute pointer-events-none"
                style={{
                  top: '0',
                  left: 0,
                  width: '100%',
                  height: '48px',
                  overflow: 'visible',
                }}
              >
                {/* 水平線（複数の子がいる場合） */}
                {childPositions.length > 1 && (
                  <line
                    x1={Math.min(...childPositions)}
                    y1={0}
                    x2={Math.max(...childPositions)}
                    y2={0}
                    stroke="#9ca3af"
                    strokeWidth="2"
                  />
                )}

                {/* 各子への垂直線 */}
                {childPositions.map((x, index) => (
                  <line
                    key={index}
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={48}
                    stroke="#9ca3af"
                    strokeWidth="2"
                  />
                ))}
              </svg>
            )}

            {childrenArray.map((child, index) => (
              <div key={index} className="tree-child">{child}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
