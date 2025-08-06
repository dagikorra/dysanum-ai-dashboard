"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function HomePage() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      setResult("Error generating response.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-black text-white py-6 px-10 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Market Analysis</h1>
        <nav className="space-x-4">
          <a href="/dashboard" className="hover:underline">Dashboard</a>
          <a href="/settings" className="hover:underline">Settings</a>
          <Button className="bg-blue-600 text-white">Subscribe</Button>
          <Button variant="outline" className="ml-2">Log In</Button>
        </nav>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10">
        <Card className="col-span-1 md:col-span-2">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-4">AI Market Analysis Generator</h2>
            <Textarea
              placeholder="Ask a question like: 'What is the market outlook for tech stocks this week?'"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="mb-4"
            />
            <Button onClick={handleGenerate} disabled={loading} className="mb-4">
              {loading ? "Generating..." : "Generate Analysis"}
            </Button>
            {result && <p className="whitespace-pre-wrap text-sm bg-white p-4 rounded shadow">{result}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-2">Daily Market Analysis</h2>
            <p className="mb-4 text-sm">A volatile outlook shift on a typical trading day. An equity market surge in response to inflation data...</p>
            <Button variant="secondary">Read More</Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-2">Monthly Market Analysis</h2>
            <p className="mb-4 text-sm">Choppy performance this month due to inflation fears, interest rate hikes, and sector rotation...</p>
            <Button variant="secondary">Read More</Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-2">Weekly Market Analysis</h2>
            <p className="mb-4 text-sm">Markets dipped due to weak earnings and geopolitical risks, increasing volatility and caution...</p>
            <Button variant="secondary">Read More</Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-2">Daily Options Ideas</h2>
            <ul className="text-sm list-disc list-inside mb-4">
              <li>Buy calls on ABC Co. (ABC) post-breakout above resistance</li>
              <li>Sell puts on XYZ Corp. (XYZ) near support</li>
              <li>Long bids on DEF Inc. (DEF) showing bullish momentum</li>
            </ul>
            <Button variant="secondary">View Ideas</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
