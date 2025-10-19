import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

export default function BarChart({ months, views, title, data }) {
  const containerRef = useRef();
  const [width, setWidth] = useState(100);

  // Resize observer to make chart responsive
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) setWidth(entry.contentRect.width);
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Chart rendering
  useEffect(() => {
    if (!data || data.length === 0) return;

    const margin = { top: 20, right: 10, bottom: 40, left: 10 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = 300 - margin.top - margin.bottom;

    const container = d3.select(containerRef.current);
    container.select("svg").selectAll("*").remove(); // clear previous chart

    const svg = container
      .select("svg")
      .attr("width", innerWidth)
      .attr("height", innerHeight + margin.top + margin.bottom);

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left + 10}, ${margin.top})`);

    // Scales
    const xscale = d3
      .scaleBand()
      .domain(months)
      .range([0, width - 10])
      .padding(0.3);

    const yscale = d3
      .scaleLinear()
      .domain([0, d3.max(views)])
      .range([innerHeight, 0])
      .nice();

    // Axes
    const xaxis = d3.axisBottom(xscale);
    const yaxis = d3.axisLeft(yscale).ticks(5);

    g.append("g").attr("transform", `translate(0, ${innerHeight})`).call(xaxis);

    g.append("g").call(yaxis);

    // Tooltip
    const tooltip = container
      .append("div")
      .style("position", "absolute")
      .style("background", "rgba(0,0,0,0.75)")
      .style("color", "white")
      .style("padding", "6px 10px")
      .style("font-size", "12px")
      .style("border-radius", "6px")
      .style("pointer-events", "none")
      .style("opacity", 0)
      .style("transition", "opacity 0.2s");

    // Bars
    g.selectAll(".bar")
      .data(data)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", (d) => xscale(d.x))
      .attr("width", xscale.bandwidth())
      .attr("y", (d) => yscale(d.y))
      .attr("height", (d) => innerHeight - yscale(d.y))
      .attr("fill", "#3B82F6")
      .on("mouseenter", function (event, d) {
        tooltip
          .style("opacity", 1)
          .html(`<strong>${d.x}</strong><br>${d.y.toLocaleString()} views`)
          .style("left", event.offsetX + "px")
          .style("top", event.offsetY + "px");
        d3.select(this).attr("fill", "#2563EB"); // darker on hover
      })
      .on("mousemove", function (event) {
        tooltip
          .style("left", event.offsetX - 25 + "px")
          .style("top", event.offsetY - 60 + "px");
      })
      .on("mouseleave", function () {
        tooltip.style("opacity", 0);
        d3.select(this).attr("fill", "#3B82F6");
      });
  }, [width, data]);

  return (
    <div className="p-[1em] border-[var(--border-color)] border-1 rounded-[8px] relative overflow-hidden">
      <p className="pb-[0.5em] tracking-wider">{title}</p>
      <div ref={containerRef} className="relative w-full">
        <svg className="w-[100%] overflow-visible"></svg>
      </div>
    </div>
  );
}
