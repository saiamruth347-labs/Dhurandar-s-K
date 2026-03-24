"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Search,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CropPrice {
  id: string;
  name: string;
  price: number;
  previousPrice: number;
  unit: string;
  market: string;
  category: string;
  lastUpdated: string;
}

// Mock data for demonstration
const mockPrices: CropPrice[] = [
  { id: "1", name: "Rice (Basmati)", price: 3500, previousPrice: 3400, unit: "quintal", market: "Delhi", category: "cereals", lastUpdated: "2 hours ago" },
  { id: "2", name: "Rice (Common)", price: 2200, previousPrice: 2250, unit: "quintal", market: "Hyderabad", category: "cereals", lastUpdated: "1 hour ago" },
  { id: "3", name: "Wheat", price: 2450, previousPrice: 2400, unit: "quintal", market: "Delhi", category: "cereals", lastUpdated: "3 hours ago" },
  { id: "4", name: "Cotton", price: 6800, previousPrice: 6500, unit: "quintal", market: "Mumbai", category: "commercial", lastUpdated: "2 hours ago" },
  { id: "5", name: "Sugarcane", price: 350, previousPrice: 345, unit: "quintal", market: "UP", category: "commercial", lastUpdated: "4 hours ago" },
  { id: "6", name: "Maize", price: 1950, previousPrice: 1980, unit: "quintal", market: "Bangalore", category: "cereals", lastUpdated: "1 hour ago" },
  { id: "7", name: "Soybean", price: 4500, previousPrice: 4350, unit: "quintal", market: "Indore", category: "oilseeds", lastUpdated: "2 hours ago" },
  { id: "8", name: "Groundnut", price: 5500, previousPrice: 5400, unit: "quintal", market: "Gujarat", category: "oilseeds", lastUpdated: "3 hours ago" },
  { id: "9", name: "Chilli (Red)", price: 8500, previousPrice: 8200, unit: "quintal", market: "Guntur", category: "spices", lastUpdated: "1 hour ago" },
  { id: "10", name: "Turmeric", price: 9200, previousPrice: 9000, unit: "quintal", market: "Nizamabad", category: "spices", lastUpdated: "2 hours ago" },
  { id: "11", name: "Onion", price: 2800, previousPrice: 3100, unit: "quintal", market: "Nashik", category: "vegetables", lastUpdated: "30 mins ago" },
  { id: "12", name: "Potato", price: 1500, previousPrice: 1450, unit: "quintal", market: "Agra", category: "vegetables", lastUpdated: "1 hour ago" },
  { id: "13", name: "Tomato", price: 3200, previousPrice: 3500, unit: "quintal", market: "Bangalore", category: "vegetables", lastUpdated: "45 mins ago" },
  { id: "14", name: "Mustard", price: 5100, previousPrice: 4900, unit: "quintal", market: "Jaipur", category: "oilseeds", lastUpdated: "2 hours ago" },
];

const categories = [
  { id: "all", name: "All Crops" },
  { id: "cereals", name: "Cereals" },
  { id: "oilseeds", name: "Oilseeds" },
  { id: "vegetables", name: "Vegetables" },
  { id: "spices", name: "Spices" },
  { id: "commercial", name: "Commercial" },
];

export default function MarketPage() {
  const [prices, setPrices] = useState<CropPrice[]>(mockPrices);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(false);

  const refreshPrices = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Add some random price changes
      setPrices(
        mockPrices.map((p) => ({
          ...p,
          price: p.price + Math.floor((Math.random() - 0.5) * 100),
        }))
      );
      setIsLoading(false);
    }, 1000);
  };

  const filteredPrices = prices.filter((price) => {
    const matchesSearch = price.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || price.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getChangePercent = (current: number, previous: number): number => {
    return ((current - previous) / previous) * 100;
  };

  const topGainers = [...prices]
    .sort((a, b) => getChangePercent(b.price, b.previousPrice) - getChangePercent(a.price, a.previousPrice))
    .slice(0, 5);

  const topLosers = [...prices]
    .sort((a, b) => getChangePercent(a.price, a.previousPrice) - getChangePercent(b.price, b.previousPrice))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Market Prices
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Real-time crop prices from major agricultural markets
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search crops..."
              className="pl-10"
            />
          </div>
          <Button variant="outline" onClick={refreshPrices} disabled={isLoading}>
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 bg-gradient-to-br from-green-500 to-emerald-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Top Gainer</p>
                <p className="text-2xl font-bold">{topGainers[0]?.name}</p>
                <p className="text-green-100">
                  +{getChangePercent(topGainers[0]?.price, topGainers[0]?.previousPrice).toFixed(1)}%
                </p>
              </div>
              <ArrowUpRight className="w-10 h-10 text-white/50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-red-500 to-rose-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">Top Loser</p>
                <p className="text-2xl font-bold">{topLosers[0]?.name}</p>
                <p className="text-red-100">
                  {getChangePercent(topLosers[0]?.price, topLosers[0]?.previousPrice).toFixed(1)}%
                </p>
              </div>
              <ArrowDownRight className="w-10 h-10 text-white/50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Crops</p>
                <p className="text-2xl font-bold">{prices.length}</p>
                <p className="text-blue-100">Tracked across markets</p>
              </div>
              <BarChart3 className="w-10 h-10 text-white/50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Categories */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent">
          {categories.map((category) => (
            <TabsTrigger
              key={category.id}
              value={category.id}
              className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
            >
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Price Table */}
      <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Crop
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Change
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Market
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Updated
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredPrices.map((crop, index) => {
                  const changePercent = getChangePercent(crop.price, crop.previousPrice);
                  const isUp = changePercent >= 0;

                  return (
                    <motion.tr
                      key={crop.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900 dark:text-white">
                          {crop.name}
                        </div>
                        <div className="text-sm text-gray-500 capitalize">
                          {crop.category}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-900 dark:text-white">
                          {formatCurrency(crop.price)}
                        </div>
                        <div className="text-sm text-gray-500">per {crop.unit}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${
                            isUp
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          }`}
                        >
                          {isUp ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          {isUp ? "+" : ""}
                          {changePercent.toFixed(1)}%
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                        {crop.market}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {crop.lastUpdated}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
