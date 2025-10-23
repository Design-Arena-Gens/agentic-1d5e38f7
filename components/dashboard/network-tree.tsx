"use client";

import * as d3 from "d3";
import { useEffect, useRef } from "react";
import { formatCurrency } from "@/lib/utils";

interface NetworkNode {
  name: string;
  affiliateId: string;
  volume: number;
  children?: NetworkNode[] | readonly NetworkNode[];
}

interface NetworkTreeProps {
  data: NetworkNode;
}

export default function NetworkTree({ data }: NetworkTreeProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    const g = svg
      .attr("viewBox", [-width / 2, -height / 2, width, height])
      .append("g")
      .attr("transform", `translate(0, 0)`);

    const treeLayout = d3.tree<NetworkNode>().size([360, Math.min(width, height) / 2 - 50]);
    const normalizedData = JSON.parse(JSON.stringify(data)) as NetworkNode;
    const root = d3
      .hierarchy(normalizedData)
      .sum((d) => d.volume)
      .sort((a, b) => (b?.value ?? 0) - (a?.value ?? 0));

    treeLayout(root);

    const linkGenerator = d3
      .linkRadial<d3.HierarchyPointLink<NetworkNode>, d3.HierarchyPointNode<NetworkNode>>()
      .angle((d) => (d.x / 180) * Math.PI)
      .radius((d) => d.y);

    const links = root.links() as d3.HierarchyPointLink<NetworkNode>[];

    g.append("g")
      .attr("fill", "none")
      .attr("stroke", "rgba(148, 163, 184, 0.25)")
      .attr("stroke-width", 1.2)
      .selectAll("path")
      .data(links)
      .join("path")
      .attr("d", (d) => linkGenerator(d) ?? "");

    const node = g
      .append("g")
      .selectAll("g")
      .data(root.descendants())
      .join("g")
      .attr("transform", (d) => {
        const angle = (d.x ?? 0) - 90;
        const radius = d.y ?? 0;
        const flip = (d.x ?? 0) < 180 ? "" : "rotate(180)";
        return `rotate(${angle}) translate(${radius},0) ${flip} translate(-70,-18)`;
      });

    node
      .append("rect")
      .attr("width", 140)
      .attr("height", 40)
      .attr("rx", 12)
      .attr("fill", (d) => (d.depth === 0 ? "rgba(99,102,241,0.35)" : "rgba(15,23,42,0.75)"))
      .attr("stroke", (d) => (d.depth === 0 ? "rgba(129,140,248,0.7)" : "rgba(148,163,184,0.3)"))
      .attr("stroke-width", 1.2);

    node
      .append("text")
      .attr("x", 12)
      .attr("y", 16)
      .attr("fill", "#e2e8f0")
      .attr("font-size", 11)
      .attr("font-weight", 600)
      .text((d) => d.data.name);

    node
      .append("text")
      .attr("x", 12)
      .attr("y", 30)
      .attr("fill", "rgba(148, 163, 184, 0.9)")
      .attr("font-size", 10)
      .text((d) => `${d.data.affiliateId} • ${formatCurrency(d.data.volume)}`);
  }, [data]);

  return <svg ref={svgRef} className="h-full w-full" role="img" aria-label="Downline tree" />;
}
