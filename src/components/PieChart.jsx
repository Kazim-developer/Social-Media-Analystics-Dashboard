import { useEffect, useState, useRef } from "react";
import * as d3 from "d3";

export default function PieChart({ data, title }) {
  const containerRef = useRef();
  const tooltipRef = useRef();
  const [width, setWidth] = useState(100);

  const colors = d3.scaleOrdinal([
    "#49c4f8ff",
    "#f8ea1eff",
    "#fc43fcff",
    "#2bfac6ff",
  ]);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) setWidth(entry.contentRect.width);
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!width || !data?.length) return;

    const margin = { top: 20, right: 30, bottom: 20, left: 30 };
    const height = 250; // fixed chart height, matches your <svg> CSS
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;
    const radius = Math.min(innerWidth, innerHeight) / 2;

    const svg = d3
      .select(containerRef.current)
      .select("svg")
      .attr("width", innerWidth)
      .attr("height", height);

    svg.selectAll("*").remove();

    const g = svg
      .append("g")
      .attr("transform", `translate(${innerWidth / 2}, ${height / 2})`);

    const pie = d3.pie().value((d) => d.y);
    const arc = d3.arc().innerRadius(0).outerRadius(radius);
    const hoverArc = d3
      .arc()
      .innerRadius(0)
      .outerRadius(radius + 10);

    const arcs = g
      .selectAll("path")
      .data(pie(data))
      .join("path")
      .attr("d", arc)
      .attr("fill", (_, i) => colors(i))
      .attr("stroke", "var(--border-color)")
      .attr("stroke-width", 2)
      .style("cursor", "pointer");

    const tooltip = d3.select(tooltipRef.current);

    arcs
      .on("mouseover", function (event, d) {
        const total = d3.sum(data.map((d) => d.y));
        const percent = ((d.data.y / total) * 100).toFixed(1);
        tooltip
          .style("opacity", 1)
          .html(`<strong>${d.data.x}</strong><br>${percent}% engagement`);
        d3.select(this).transition().duration(200).attr("d", hoverArc);
      })
      .on("mousemove", function (event) {
        tooltip
          .style("left", event.offsetX + 15 + "px")
          .style("top", event.offsetY - 15 + "px");
      })
      .on("mouseout", function () {
        tooltip.style("opacity", 0);
        d3.select(this).transition().duration(200).attr("d", arc);
      });
  }, [width, data]);

  return (
    <div className="p-[1em] rounded-[8px] overflow-hidden relative border-[var(--border-color)] border-1">
      <p className="pb-[0.5em] tracking-wider">{title}</p>
      <div ref={containerRef} className="relative w-full">
        <svg className="w-[100%] overflow-visible h-[250px] max-[350px]:h-[200px]"></svg>
        <div
          ref={tooltipRef}
          style={{
            position: "absolute",
            background: "rgba(0,0,0,0.8)",
            color: "white",
            padding: "6px 10px",
            borderRadius: "6px",
            fontSize: "12px",
            pointerEvents: "none",
            opacity: 0,
            transition: "opacity 0.2s ease",
          }}
        ></div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mt-[2em]">
        {data.map((d, i) => (
          <div key={d.x} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ background: colors(i) }}
            ></div>
            <span className="text-sm">{d.x}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
