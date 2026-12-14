import {
  Camera,
  Palette,
  Square,
  Type,
  ArrowRight,
  Spotlight,
  Maximize2,
  Image as ImageIcon,
  Download,
} from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Multiple Capture Modes",
    description:
      "Fullscreen, region or window capture across multiple monitors, with configurable global hotkeys and a tray icon.",
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    icon: Palette,
    title: "Rich Annotation Tools",
    description:
      "Shapes, arrows, text, and spotlight with full styling controls including opacity and colors.",
    gradient: "from-indigo-500 to-indigo-600",
  },
  {
    icon: Square,
    title: "Custom Shapes",
    description:
      "Rectangles and ellipses with adjustable border radius, fill colors, and stroke widths.",
    gradient: "from-indigo-600 to-blue-600",
  },
  {
    icon: Type,
    title: "Text Annotations",
    description:
      "Rich text with multiple sizes, bold/italic formatting, and real-time editing support.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: ImageIcon,
    title: "Background Options",
    description:
      "Transparent, solid colors, gradients, catalog images, or looks pulled from the colors of your own screenshot.",
    gradient: "from-indigo-500 to-indigo-700",
  },
  {
    icon: Maximize2,
    title: "Output Sizing",
    description:
      "Custom dimensions, social media presets, and standard aspect ratios for any platform.",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    icon: ArrowRight,
    title: "Arrows & Lines",
    description:
      "Directional callouts with straight or curved styles, adjustable widths and colors.",
    gradient: "from-indigo-600 to-indigo-500",
  },
  {
    icon: Spotlight,
    title: "Spotlight Tool",
    description:
      "Highlight specific areas with dimmed backgrounds to draw attention exactly where you need it.",
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    icon: Download,
    title: "Multiple Export Formats",
    description:
      "Export as PNG, JPEG or WebP at 1x, 2x or 3x scale, copy to the clipboard, or quick-save to a folder.",
    gradient: "from-blue-500 to-indigo-600",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1.5 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6">
            Features
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 tracking-tight">
            Everything You Need
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Professional screenshot capture and annotation tools at your
            fingertips
          </p>
        </div>

        {/* Features Grid - 3 columns for 9 items */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.gradient} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon
                  className="w-6 h-6 text-white"
                  size={24}
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
