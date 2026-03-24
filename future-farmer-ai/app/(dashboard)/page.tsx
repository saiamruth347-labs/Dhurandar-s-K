"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  MessageSquare,
  Cloud,
  TrendingUp,
  Calculator,
  Scan,
  Store,
  ArrowRight,
  Sun,
  Droplets,
  Wind,
  ThermometerSun,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const quickActions = [
  {
    title: "Ask AI Assistant",
    description: "Get instant farming advice",
    icon: MessageSquare,
    href: "/dashboard/chat",
    color: "from-green-500 to-emerald-600",
    bgColor: "bg-green-50 dark:bg-green-900/20",
  },
  {
    title: "Check Weather",
    description: "7-day forecast for your area",
    icon: Cloud,
    href: "/dashboard/weather",
    color: "from-blue-500 to-cyan-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    title: "Market Prices",
    description: "Track crop prices today",
    icon: TrendingUp,
    href: "/dashboard/market",
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
  },
  {
    title: "Cost Calculator",
    description: "Calculate farming costs",
    icon: Calculator,
    href: "/dashboard/calculator",
    color: "from-purple-500 to-pink-600",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
  },
  {
    title: "Disease Detection",
    description: "Scan plant for diseases",
    icon: Scan,
    href: "/dashboard/disease",
    color: "from-red-500 to-rose-600",
    bgColor: "bg-red-50 dark:bg-red-900/20",
  },
  {
    title: "Marketplace",
    description: "Buy and sell produce",
    icon: Store,
    href: "/dashboard/marketplace",
    color: "from-teal-500 to-green-600",
    bgColor: "bg-teal-50 dark:bg-teal-900/20",
  },
];

const weatherHighlights = [
  { icon: Sun, label: "Sunny", value: "32°C", color: "text-amber-500" },
  { icon: Droplets, label: "Humidity", value: "65%", color: "text-blue-500" },
  { icon: Wind, label: "Wind", value: "12 km/h", color: "text-gray-500" },
  { icon: ThermometerSun, label: "Feels Like", value: "34°C", color: "text-orange-500" },
];

const recentPrices = [
  { crop: "Rice", price: "₹2,150", change: "+2.5%", isUp: true },
  { crop: "Wheat", price: "₹2,450", change: "-1.2%", isUp: false },
  { crop: "Cotton", price: "₹6,800", change: "+4.1%", isUp: true },
  { crop: "Sugarcane", price: "₹350", change: "+0.8%", isUp: true },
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

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Quick Actions Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <motion.div key={action.title} variants={itemVariants}>
                <Link href={action.href}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 group cursor-pointer border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-14 h-14 rounded-2xl ${action.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Icon className="w-7 h-7 text-gray-700 dark:text-gray-300" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{action.title}</CardTitle>
                          <CardDescription>{action.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center text-green-600 dark:text-green-400 font-medium text-sm group-hover:translate-x-2 transition-transform">
                        Open
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Weather & Market Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weather Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="border-0 bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 text-white overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white text-2xl">Today&apos;s Weather</CardTitle>
                  <CardDescription className="text-blue-100">
                    Hyderabad, Telangana
                  </CardDescription>
                </div>
                <div className="text-5xl">☀️</div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4">
                {weatherHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="text-center">
                      <Icon className="w-6 h-6 mx-auto mb-2 text-white/80" />
                      <div className="text-xl font-bold text-white">{item.value}</div>
                      <div className="text-xs text-blue-100">{item.label}</div>
                    </div>
                  );
                })}
              </div>
              <Link href="/dashboard/weather">
                <Button
                  variant="secondary"
                  className="w-full mt-6 bg-white/20 hover:bg-white/30 text-white border-0"
                >
                  View Full Forecast
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>

        {/* Market Prices Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Market Prices</CardTitle>
                  <CardDescription>Today&apos;s crop prices</CardDescription>
                </div>
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPrices.map((item, index) => (
                  <motion.div
                    key={item.crop}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50"
                  >
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {item.crop}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        per quintal
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900 dark:text-white">
                        {item.price}
                      </div>
                      <div
                        className={`text-sm font-medium ${
                          item.isUp ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {item.change}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <Link href="/dashboard/market">
                <Button variant="outline" className="w-full mt-6">
                  View All Prices
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* AI Assistant Promo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card className="border-0 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-hero-pattern opacity-10" />
          <CardContent className="p-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Need Farming Advice?
                  </h3>
                  <p className="text-green-100 max-w-md">
                    Ask our AI assistant anything about crops, weather, diseases, or
                    market trends. Available 24/7 in English and Telugu!
                  </p>
                </div>
              </div>
              <Link href="/dashboard/chat">
                <Button
                  size="lg"
                  className="bg-white text-green-600 hover:bg-green-50 shadow-lg"
                >
                  Start Chatting
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
