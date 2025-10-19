import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

export default function LineChart({ data, title }) {
  const containerRef = useRef();
  const [width, setWidth] = useState(100);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) setWidth(entry.contentRect.width);
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!data || data.length === 0) return;

    const margin = { top: 20, right: 10, bottom: 40, left: 10 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = 300 - margin.top - margin.bottom;

    d3.select(containerRef.current).select("svg").selectAll("*").remove();

    const svg = d3
      .select(containerRef.current)
      .select("svg")
      .attr("width", innerWidth)
      .attr("height", innerHeight + margin.top + margin.bottom);

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left + 10}, ${margin.top})`);

    // X scale
    const xScale = d3
      .scalePoint()
      .domain(data.map((d) => d.x))
      .range([0, width - 15])
      .padding(0.5);

    // Y scale (auto adaptive)
    const maxY = d3.max(data, (d) => d.y);
    const roundedMax =
      maxY > 1000 ? Math.ceil(maxY / 20000) * 20000 : Math.ceil(maxY / 10) * 10; // For smaller values

    const yScale = d3
      .scaleLinear()
      .domain([0, roundedMax])
      .nice()
      .range([innerHeight, 0]);

    // Axis
    const axisBottom = d3.axisBottom(xScale);

    const axisLeft = d3
      .axisLeft(yScale)
      .ticks(maxY > 1000 ? 5 : 10)
      .tickFormat((d) => (maxY > 1000 ? `${d / 1000}k` : d.toLocaleString()));

    g.append("g")
      .attr("transform", `translate(0, ${innerHeight})`)
      .call(axisBottom)
      .selectAll("text")
      .attr("fill", "black");

    g.append("g").call(axisLeft).selectAll("text").attr("fill", "black");

    // Line generator
    const line = d3
      .line()
      .x((d) => xScale(d.x))
      .y((d) => yScale(d.y))
      .curve(d3.curveMonotoneX);

    g.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#3B82F6")
      .attr("stroke-width", 2)
      .attr("d", line);

    // Tooltip setup
    const tooltip = d3
      .select(containerRef.current)
      .append("div")
      .style("position", "absolute")
      .style("padding", "6px 10px")
      .style("background", "rgba(0,0,0,0.75)")
      .style("color", "white")
      .style("font-size", "12px")
      .style("border-radius", "6px")
      .style("pointer-events", "none")
      .style("opacity", 0)
      .style("transition", "opacity 0.2s");

    // Points + tooltip interaction
    g.selectAll(".dot")
      .data(data)
      .enter()
      .append("circle")
      .attr("class", "dot")
      .attr("cx", (d) => xScale(d.x))
      .attr("cy", (d) => yScale(d.y))
      .attr("r", 5)
      .attr("fill", "#3B82F6")
      .on("mouseenter", function (event, d) {
        tooltip
          .style("opacity", 1)
          .html(`<strong>${d.x}</strong><br>${d.y.toLocaleString()}`)
          .style("left", event.offsetX - 25 + "px")
          .style("top", event.offsetY - 60 + "px");
        d3.select(this).attr("r", 7);
      })
      .on("mouseleave", function () {
        tooltip.style("opacity", 0);
        d3.select(this).attr("r", 5);
      });
  }, [width, data]);

  return (
    <div className="p-[1em] border-[var(--border-color)] border-1 rounded-[8px] overflow-hidden">
      <p className="pb-[0.5em] tracking-wider">{title}</p>
      <div ref={containerRef} className="relative w-full">
        <svg className="w-[100%] overflow-visible"></svg>
      </div>
    </div>
  );
}
