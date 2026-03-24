"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calculator,
  Leaf,
  Droplets,
  Users,
  Truck,
  PiggyBank,
  TrendingUp,
  IndianRupee,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CostInputs {
  cropType: string;
  landArea: number;
  seedCost: number;
  fertilizerCost: number;
  pesticideCost: number;
  laborCost: number;
  irrigationCost: number;
  otherCosts: number;
}

interface CostResult {
  totalCost: number;
  costPerAcre: number;
  expectedYield: number;
  expectedRevenue: number;
  expectedProfit: number;
  profitMargin: number;
  roi: number;
}

const cropYieldData: Record<string, { yieldPerAcre: number; pricePerQuintal: number }> = {
  rice: { yieldPerAcre: 25, pricePerQuintal: 2200 },
  wheat: { yieldPerAcre: 20, pricePerQuintal: 2400 },
  cotton: { yieldPerAcre: 8, pricePerQuintal: 6500 },
  sugarcane: { yieldPerAcre: 350, pricePerQuintal: 350 },
  maize: { yieldPerAcre: 30, pricePerQuintal: 1900 },
  soybean: { yieldPerAcre: 12, pricePerQuintal: 4500 },
  groundnut: { yieldPerAcre: 15, pricePerQuintal: 5500 },
  chilli: { yieldPerAcre: 20, pricePerQuintal: 8000 },
};

export default function CalculatorPage() {
  const [inputs, setInputs] = useState<CostInputs>({
    cropType: "rice",
    landArea: 5,
    seedCost: 3000,
    fertilizerCost: 8000,
    pesticideCost: 4000,
    laborCost: 15000,
    irrigationCost: 5000,
    otherCosts: 3000,
  });

  const [result, setResult] = useState<CostResult | null>(null);

  const calculateCosts = () => {
    const totalCost =
      inputs.seedCost +
      inputs.fertilizerCost +
      inputs.pesticideCost +
      inputs.laborCost +
      inputs.irrigationCost +
      inputs.otherCosts;

    const cropData = cropYieldData[inputs.cropType] || cropYieldData.rice;
    const expectedYield = cropData.yieldPerAcre * inputs.landArea;
    const expectedRevenue = expectedYield * cropData.pricePerQuintal;
    const expectedProfit = expectedRevenue - totalCost;
    const profitMargin = (expectedProfit / expectedRevenue) * 100;
    const roi = (expectedProfit / totalCost) * 100;

    setResult({
      totalCost,
      costPerAcre: totalCost / inputs.landArea,
      expectedYield,
      expectedRevenue,
      expectedProfit,
      profitMargin,
      roi,
    });
  };

  const resetForm = () => {
    setInputs({
      cropType: "rice",
      landArea: 5,
      seedCost: 3000,
      fertilizerCost: 8000,
      pesticideCost: 4000,
      laborCost: 15000,
      irrigationCost: 5000,
      otherCosts: 3000,
    });
    setResult(null);
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const costItems = [
    { key: "seedCost", label: "Seeds", icon: Leaf, color: "text-green-500" },
    { key: "fertilizerCost", label: "Fertilizers", icon: Droplets, color: "text-blue-500" },
    { key: "pesticideCost", label: "Pesticides", icon: Leaf, color: "text-amber-500" },
    { key: "laborCost", label: "Labor", icon: Users, color: "text-purple-500" },
    { key: "irrigationCost", label: "Irrigation", icon: Droplets, color: "text-cyan-500" },
    { key: "otherCosts", label: "Other", icon: Truck, color: "text-gray-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Farming Cost Calculator
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Calculate your farming costs and estimate profits
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-green-500" />
                Enter Your Costs
              </CardTitle>
              <CardDescription>
                Fill in your farming expenses to calculate profitability
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Crop Type & Land Area */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Crop Type</Label>
                  <select
                    value={inputs.cropType}
                    onChange={(e) =>
                      setInputs({ ...inputs, cropType: e.target.value })
                    }
                    className="w-full h-11 rounded-xl border border-input bg-background px-4"
                  >
                    {Object.keys(cropYieldData).map((crop) => (
                      <option key={crop} value={crop}>
                        {crop.charAt(0).toUpperCase() + crop.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Land Area (acres)</Label>
                  <Input
                    type="number"
                    value={inputs.landArea}
                    onChange={(e) =>
                      setInputs({ ...inputs, landArea: parseFloat(e.target.value) || 0 })
                    }
                    min="0"
                  />
                </div>
              </div>

              {/* Cost Inputs */}
              <div className="grid grid-cols-2 gap-4">
                {costItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.key} className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${item.color}`} />
                        {item.label} (₹)
                      </Label>
                      <Input
                        type="number"
                        value={inputs[item.key as keyof CostInputs]}
                        onChange={(e) =>
                          setInputs({
                            ...inputs,
                            [item.key]: parseFloat(e.target.value) || 0,
                          })
                        }
                        min="0"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="gradient" onClick={calculateCosts} className="flex-1">
                  <Calculator className="w-4 h-4 mr-2" />
                  Calculate
                </Button>
                <Button variant="outline" onClick={resetForm}>
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {result ? (
            <div className="space-y-4">
              {/* Summary Card */}
              <Card className="border-0 bg-gradient-to-br from-green-500 to-emerald-600 text-white">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-sm text-green-100 mb-1">Expected Profit</div>
                    <div
                      className={`text-4xl font-bold ${
                        result.expectedProfit >= 0 ? "text-white" : "text-red-200"
                      }`}
                    >
                      {formatCurrency(result.expectedProfit)}
                    </div>
                    <div className="text-green-100 text-sm mt-1">
                      ROI: {result.roi.toFixed(1)}%
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <IndianRupee className="w-6 h-6 mx-auto mb-2" />
                      <div className="text-lg font-bold">
                        {formatCurrency(result.totalCost)}
                      </div>
                      <div className="text-xs text-green-100">Total Cost</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                      <div className="text-lg font-bold">
                        {formatCurrency(result.expectedRevenue)}
                      </div>
                      <div className="text-xs text-green-100">Expected Revenue</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Details */}
              <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Detailed Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <span className="text-gray-600 dark:text-gray-400">Cost per Acre</span>
                    <span className="font-semibold">{formatCurrency(result.costPerAcre)}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <span className="text-gray-600 dark:text-gray-400">Expected Yield</span>
                    <span className="font-semibold">{result.expectedYield.toFixed(1)} quintals</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <span className="text-gray-600 dark:text-gray-400">Profit Margin</span>
                    <span
                      className={`font-semibold ${
                        result.profitMargin >= 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {result.profitMargin.toFixed(1)}%
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm h-full flex items-center justify-center">
              <CardContent className="text-center py-12">
                <PiggyBank className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Enter Your Costs
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Fill in the form and click Calculate to see your profit analysis
                </p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}
