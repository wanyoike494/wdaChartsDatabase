"use client";

// Import React hooks
import { useEffect, useRef } from "react";

// Import all of D3
import * as d3 from "d3";

// Create the component
export default function BarChartContinentsPopulation() {
    // Reference to the SVG element
    const svgRef = useRef<SVGSVGElement | null>(null);

    useEffect(() => {

        // Stop if the SVG hasn't been rendered yet
        if (!svgRef.current) return;

        // Remove everything inside the SVG before drawing again
        d3.select(svgRef.current).selectAll("*").remove();

        // -------------------------
        // SVG Dimensions
        // -------------------------

        // Total SVG width
        const width = 700;

        // Total SVG height
        const height = 500;

        // Margins around the chart
        const margin = {
            top: 40,
            right: 20,
            bottom: 60,
            left: 90,
        };

        // Calculate the chart drawing width
        const chartWidth = width - margin.left - margin.right;

        // Calculate the chart drawing height
        const chartHeight = height - margin.top - margin.bottom;

        // Select the SVG
        const svg = d3
            .select(svgRef.current)
            .attr("width", width)
            .attr("height", height);

        // Create a group for the chart
        const chart = svg
            .append("g")
            .attr(
                "transform",
                `translate(${margin.left},${margin.top})`
            );

        // -------------------------
        // Load CSV
        // -------------------------

        d3.csv("https://raw.githubusercontent.com/wanyoike494/Datasets/refs/heads/main/demographics/population/originalData/continentsPopulationOnly2026.csv").then((data) => {

            // Convert population from string to number
            data.forEach((d: any) => {
                d.Population = +d.Population;
            });

            // -------------------------
            // X Scale
            // -------------------------

            const xScale = d3
                .scaleBand()

                // Continents become categories
                .domain(data.map((d: any) => d.Continent))

                // Width available
                .range([0, chartWidth])

                // Space between bars
                .padding(0.25);

            // -------------------------
            // Y Scale
            // -------------------------

            const yScale = d3
                .scaleLinear()

                // Minimum starts at zero
                .domain([
                    0,
                    d3.max(data, (d: any) => d.Population) ?? 0,
                ])

                // SVG grows downward, so reverse the range
                .range([chartHeight, 0]);

            // -------------------------
            // X Axis
            // -------------------------

            chart
                .append("g")

                // Move axis to the bottom
                .attr(
                    "transform",
                    `translate(0,${chartHeight})`
                )

                // Draw the axis
                .call(d3.axisBottom(xScale));

            // -------------------------
            // Y Axis
            // -------------------------

            chart
                .append("g")
                .call(
                    d3.axisLeft(yScale).ticks(6)
                );

            // -------------------------
            // Draw Bars
            // -------------------------

            chart
                .selectAll("rect")

                // Bind data
                .data(data)

                // Create missing rectangles
                .enter()

                // Create one rectangle per continent
                .append("rect")

                // Horizontal position
                .attr("x", (d: any) => xScale(d.Continent)!)

                // Vertical position
                .attr("y", (d: any) => yScale(d.Population))

                // Width of each bar
                .attr("width", xScale.bandwidth())

                // Height of each bar
                .attr(
                    "height",
                    (d: any) => chartHeight - yScale(d.Population)
                )

                // Fill color
                .attr("fill", "#2563eb");
        });

    }, []);

    return (

        <div className="flex gap-8 items-start">

            {/* Chart */}

            <svg
                ref={svgRef}
                className="border rounded-lg shadow-lg"
            />

            {/* Insights */}

            <div className="w-72">

                <h2 className="text-xl font-bold mb-4">
                    Insights
                </h2>

                <p className="mb-3">
                    • Largest continent by population.
                </p>

                <p className="mb-3">
                    • Smallest continent by population.
                </p>

                <p className="mb-3">
                    • Compare Asia with Africa.
                </p>

                <p>
                    • Additional insights will be generated from the dataset in later lessons.
                </p>

            </div>

        </div>
    );
}