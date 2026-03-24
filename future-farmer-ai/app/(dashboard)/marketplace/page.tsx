"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Store,
  Plus,
  Search,
  MapPin,
  Phone,
  IndianRupee,
  Package,
  Filter,
  Grid,
  List,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Product {
  id: string;
  farmerName: string;
  cropName: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  location: string;
  phone: string;
  description: string;
  image: string;
  category: string;
  isVerified: boolean;
  postedAt: string;
}

const mockProducts: Product[] = [
  {
    id: "1",
    farmerName: "Ravi Kumar",
    cropName: "Organic Rice (Basmati)",
    quantity: 500,
    unit: "kg",
    pricePerUnit: 85,
    location: "Karimnagar, Telangana",
    phone: "+91 98765 43210",
    description: "Premium organic basmati rice, grown without pesticides. Fresh harvest.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400",
    category: "cereals",
    isVerified: true,
    postedAt: "2 hours ago",
  },
  {
    id: "2",
    farmerName: "Lakshmi Devi",
    cropName: "Fresh Tomatoes",
    quantity: 200,
    unit: "kg",
    pricePerUnit: 45,
    location: "Medak, Telangana",
    phone: "+91 87654 32109",
    description: "Farm fresh tomatoes, picked this morning. Perfect for restaurants.",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400",
    category: "vegetables",
    isVerified: true,
    postedAt: "5 hours ago",
  },
  {
    id: "3",
    farmerName: "Venkat Reddy",
    cropName: "Red Chilli (Guntur)",
    quantity: 100,
    unit: "kg",
    pricePerUnit: 180,
    location: "Guntur, Andhra Pradesh",
    phone: "+91 76543 21098",
    description: "Famous Guntur red chilli, high quality and spicy. Dried and ready.",
    image: "https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?w=400",
    category: "spices",
    isVerified: false,
    postedAt: "1 day ago",
  },
  {
    id: "4",
    farmerName: "Suresh Patel",
    cropName: "Cotton (DCH-32)",
    quantity: 50,
    unit: "quintal",
    pricePerUnit: 6500,
    location: "Warangal, Telangana",
    phone: "+91 65432 10987",
    description: "High-quality cotton, excellent fiber length. Suitable for spinning.",
    image: "https://images.unsplash.com/photo-1594897030264-ab7d87efc473?w=400",
    category: "commercial",
    isVerified: true,
    postedAt: "3 days ago",
  },
  {
    id: "5",
    farmerName: "Anjali Singh",
    cropName: "Fresh Onions",
    quantity: 300,
    unit: "kg",
    pricePerUnit: 35,
    location: "Nashik, Maharashtra",
    phone: "+91 54321 09876",
    description: "Premium quality onions from Nashik. Long storage life.",
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400",
    category: "vegetables",
    isVerified: true,
    postedAt: "6 hours ago",
  },
  {
    id: "6",
    farmerName: "Mahesh Kumar",
    cropName: "Groundnuts",
    quantity: 80,
    unit: "quintal",
    pricePerUnit: 5200,
    location: "Anantapur, Andhra Pradesh",
    phone: "+91 43210 98765",
    description: "Fresh groundnuts, high oil content. Ideal for oil extraction.",
    image: "https://images.unsplash.com/photo-1567892320421-1c657571ea4a?w=400",
    category: "oilseeds",
    isVerified: false,
    postedAt: "2 days ago",
  },
];

const demandTrends = [
  { crop: "Tomatoes", demand: "High", trend: "+15%", buyers: 45 },
  { crop: "Onions", demand: "Medium", trend: "+8%", buyers: 32 },
  { crop: "Rice", demand: "High", trend: "+12%", buyers: 58 },
  { crop: "Cotton", demand: "Low", trend: "-5%", buyers: 12 },
];

const categories = [
  { id: "all", name: "All Products" },
  { id: "cereals", name: "Cereals" },
  { id: "vegetables", name: "Vegetables" },
  { id: "oilseeds", name: "Oilseeds" },
  { id: "spices", name: "Spices" },
  { id: "commercial", name: "Commercial" },
];

export default function MarketplacePage() {
  const [products] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.farmerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Farmer Marketplace
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Buy and sell agricultural produce directly from farmers
          </p>
        </div>
        <Button variant="gradient">
          <Plus className="w-4 h-4 mr-2" />
          List Your Produce
        </Button>
      </div>

      {/* Demand Trends */}
      <Card className="border-0 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Current Demand Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {demandTrends.map((item) => (
              <div
                key={item.crop}
                className="bg-white/10 rounded-xl p-4 text-center"
              >
                <div className="font-semibold mb-1">{item.crop}</div>
                <div
                  className={`text-sm ${
                    item.demand === "High"
                      ? "text-green-200"
                      : item.demand === "Medium"
                      ? "text-yellow-200"
                      : "text-red-200"
                  }`}
                >
                  {item.demand} Demand
                </div>
                <div className="text-xs text-white/70 mt-1">
                  {item.buyers} active buyers
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products or farmers..."
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("list")}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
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

      {/* Products Grid */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
        }
      >
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm overflow-hidden hover:shadow-xl transition-shadow">
              {viewMode === "grid" ? (
                <>
                  <div className="relative h-48">
                    <img
                      src={product.image}
                      alt={product.cropName}
                      className="w-full h-full object-cover"
                    />
                    {product.isVerified && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                        Verified
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
                      {product.cropName}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                      by {product.farmerName}
                    </p>

                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-2xl font-bold text-green-600">
                          {formatCurrency(product.pricePerUnit)}
                        </span>
                        <span className="text-gray-500 text-sm">/{product.unit}</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                          <Package className="w-4 h-4" />
                          {product.quantity} {product.unit}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                      <MapPin className="w-4 h-4" />
                      {product.location}
                    </div>

                    <div className="flex gap-2">
                      <Button variant="gradient" className="flex-1">
                        <Phone className="w-4 h-4 mr-2" />
                        Contact
                      </Button>
                      <Button variant="outline" className="flex-1">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </>
              ) : (
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <img
                      src={product.image}
                      alt={product.cropName}
                      className="w-24 h-24 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                            {product.cropName}
                            {product.isVerified && (
                              <span className="ml-2 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                                Verified
                              </span>
                            )}
                          </h3>
                          <p className="text-sm text-gray-500">by {product.farmerName}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-green-600">
                            {formatCurrency(product.pricePerUnit)}
                          </div>
                          <div className="text-xs text-gray-500">per {product.unit}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {product.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Package className="w-4 h-4" />
                          {product.quantity} {product.unit}
                        </span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button variant="gradient" size="sm">
                          <Phone className="w-4 h-4 mr-1" />
                          Contact
                        </Button>
                        <Button variant="outline" size="sm">
                          Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <Card className="border-0 bg-white/70 dark:bg-gray-800/70">
          <CardContent className="py-12 text-center">
            <Store className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No Products Found
            </h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
