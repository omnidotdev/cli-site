import { useEffect, useRef } from "react";

type Point = [number, number];

/** Rounded line through the points. */
const draw = (points: Point[], radius: number) =>
  points.reduce((path, [x, y], index) => {
    if (index === 0) return `M${x} ${y}`;

    const next = points[index + 1];
    if (!next) return `${path}L${x} ${y}`;

    const [px, py] = points[index - 1];
    const [nx, ny] = next;
    const before = Math.hypot(x - px, y - py);
    const after = Math.hypot(x - nx, y - ny);
    const r = Math.min(radius, before / 2, after / 2);
    if (r < 1) return `${path}L${x} ${y}`;

    const from = [x + ((px - x) / before) * r, y + ((py - y) / before) * r];
    const to = [x + ((nx - x) / after) * r, y + ((ny - y) / after) * r];

    return `${path}L${from.join(" ")}Q${x} ${y} ${to.join(" ")}`;
  }, "");

/**
 * The pipe behind the page, from the dial to the install box. It fills as you
 * scroll, and stops at every question that hasn't been answered with a yes.
 */
const Pipe = ({ allowed }: { allowed: number }) => {
  const svg = useRef<SVGSVGElement>(null);
  const allowedRef = useRef(allowed);
  const wake = useRef<() => void>(undefined);

  useEffect(() => {
    allowedRef.current = allowed;
    wake.current?.();
  }, [allowed]);

  useEffect(() => {
    const site = svg.current?.parentElement;
    const [empty, flow] = svg.current?.querySelectorAll("path") ?? [];
    if (!site || !empty || !flow) return;

    const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let length = 0;
    let filled = 0;
    let joint = Number.POSITIVE_INFINITY;
    let stops: number[] = [];
    let heights: Point[] = [];
    let frame = 0;
    let timer: ReturnType<typeof setTimeout>;

    const box = (name: string) => {
      const a = site.querySelector(`[data-pipe="${name}"]`);
      const origin = site.getBoundingClientRect();
      const rect = a?.getBoundingClientRect() ?? origin;
      const left = rect.left - origin.left;
      const top = rect.top - origin.top;

      return {
        left,
        top,
        bottom: top + rect.height,
        x: left + rect.width / 2,
        y: top + rect.height / 2,
      };
    };

    const measure = () => {
      const isNarrow = innerWidth <= 860;
      const dial = box("dial");
      const valve = box("valve");
      const build = box("build");
      const pull = box("pull");
      const models = box("models");
      const install = box("install");

      const turn = (name: string) => box(name).top + 46;
      const points: Point[] = isNarrow
        ? [
            [dial.x, dial.bottom - 8],
            [dial.x, dial.bottom + 30],
            [26, dial.bottom + 30],
            [26, install.top + 30],
          ]
        : [
            [dial.x, dial.bottom - 6],
            [dial.x, turn("plan-section")],
            [valve.x, turn("plan-section")],
            [valve.x, turn("build-section")],
            [build.x, turn("build-section")],
            [build.x, turn("pull-section")],
            [pull.left + 300, turn("pull-section")],
            [pull.left + 300, pull.bottom + 70],
            [models.x, pull.bottom + 70],
            [models.x, install.top + 20],
          ];

      const path = draw(points, isNarrow ? 18 : 46);
      empty.setAttribute("d", path);
      flow.setAttribute("d", path);
      length = flow.getTotalLength();

      heights = [];
      for (let at = 0; at <= length; at += 12)
        heights.push([at, flow.getPointAtLength(at).y]);
      const reach = (y: number) =>
        heights.find(([, h]) => h >= y)?.[0] ?? length;
      stops = [valve.y, build.top + 40, pull.top + 40].map(reach);
      joint = reach(models.y);
      wake.current?.();
    };

    const target = () => {
      const y = innerHeight * 0.72 - site.getBoundingClientRect().top;
      let reached = 0;
      for (const [at, height] of heights) if (height <= y) reached = at;
      const isAtEnd =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 4;

      return Math.min(
        isAtEnd ? length : Math.max(reached, length * 0.03),
        stops[allowedRef.current] ?? length,
      );
    };

    const tick = () => {
      const goal = target();
      const rest = goal - filled;
      const speed = Math.max(5, Math.abs(rest) * 0.055);
      filled =
        isCalm || Math.abs(rest) < 1
          ? goal
          : filled + Math.sign(rest) * Math.min(Math.abs(rest), speed);
      flow.style.strokeDasharray = `${filled} ${length + 50}`;
      site.toggleAttribute("data-full", filled >= joint);
      frame = filled === goal ? 0 : requestAnimationFrame(tick);
    };

    wake.current = () => {
      frame ||= requestAnimationFrame(tick);
    };

    const remeasure = () => {
      clearTimeout(timer);
      timer = setTimeout(measure, 80);
    };

    const observer = new ResizeObserver(remeasure);
    observer.observe(site);
    addEventListener("scroll", wake.current, { passive: true });
    document.fonts.ready.then(remeasure);
    const onScroll = wake.current;

    return () => {
      observer.disconnect();
      removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg ref={svg} className="pipe" aria-hidden="true">
      <path />
      <path className="flow" />
    </svg>
  );
};

export default Pipe;
