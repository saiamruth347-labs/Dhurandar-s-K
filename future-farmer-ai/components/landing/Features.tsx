"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Cloud,
  TrendingUp,
  Calculator,
  Scan,
  Store,
  Mic,
  Globe,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: MessageSquare,
    title: "AI Farmer Assistant",
    description:
      "Get instant answers to farming questions. Our AI provides personalized crop suggestions, fertilizer recommendations, and seasonal advice.",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50 dark:bg-green-900/20",
  },
  {
    icon: Cloud,
    title: "Weather Forecast",
    description:
      "Real-time weather updates and 7-day forecasts based on your location. Plan your farming activities with confidence.",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    icon: TrendingUp,
    title: "Market Prices",
    description:
      "Track real-time crop prices across markets. Analyze trends and make informed decisions about when to sell.",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
  },
  {
    icon: Calculator,
    title: "Cost Calculator",
    description:
      "Calculate farming costs including seeds, fertilizers, labor, and predict your expected profits with precision.",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
  },
  {
    icon: Scan,
    title: "Disease Detection",
    description:
      "Upload plant images and get AI-powered disease diagnosis with treatment recommendations and prevention tips.",
    color: "from-red-500 to-rose-500",
    bgColor: "bg-red-50 dark:bg-red-900/20",
  },
  {
    icon: Store,
    title: "Farmer Marketplace",
    description:
      "Connect with buyers directly. List your produce, view demand trends, and expand your market reach.",
    color: "from-teal-500 to-green-500",
    bgColor: "bg-teal-50 dark:bg-teal-900/20",
  },
  {
    icon: Mic,
    title: "Voice Assistant",
    description:
      "Speak your queries naturally. Our voice-enabled AI understands you and responds in your preferred language.",
    color: "from-indigo-500 to-violet-500",
    bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
  },
  {
    icon: Globe,
    title: "Multi-Language",
    description:
      "Access all features in English and Telugu. We're committed to making technology accessible to every farmer.",
    color: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-50 dark:bg-cyan-900/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function Features() {
  return (
    <section id="features" className="py-24 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-medium mb-4">
            Powerful Features
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Everything You Need to
            <span className="gradient-text"> Farm Smarter</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our comprehensive suite of tools combines AI, real-time data, and
            intuitive design to revolutionize your farming experience.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} variants={itemVariants}>
                <Card className="h-full hover:shadow-2xl transition-all duration-300 group border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div
                      className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon
                        className={`w-7 h-7 bg-gradient-to-r ${feature.color} bg-clip-text`}
                        style={{
                          stroke: `url(#gradient-${index})`,
                        }}
                      />
                      <svg width="0" height="0">
                        <defs>
                          <linearGradient id={`gradient-${index}`}>
                            <stop offset="0%" stopColor="#22c55e" />
                            <stop offset="100%" stopColor="#10b981" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
