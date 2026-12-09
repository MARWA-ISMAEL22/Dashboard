import { ChartNoAxesColumnIncreasing } from "lucide-react";

export default function BarChart({
  title,
  data,
  total,
  valuePrefix = "",
  layout = "horizontal",
}) {
  if (layout === "vertical") {
    return (
      <div className="card vertical-chart-card">
        <div className="chart-card-header">
          <h3>{title}</h3>
          <span className="chart-icon" aria-hidden="true">
            <ChartNoAxesColumnIncreasing size={18} strokeWidth={1.8} />
          </span>
        </div>

        <div className="vertical-chart" role="img" aria-label={title}>
          {data.map((item) => (
            <div className="vertical-chart-column" key={item.label}>
              <span className="vertical-chart-value">
                {valuePrefix}
                {item.value}
              </span>
              <div className="vertical-chart-track">
                <div
                  className="vertical-chart-bar"
                  style={{
                    height: total
                      ? `${Math.max((item.value / total) * 100, item.value ? 4 : 0)}%`
                      : "0%",
                  }}
                />
              </div>
              <span className="vertical-chart-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (layout === "line") {
    const chartWidth = 700;
    const chartHeight = 260;
    const left = 58;
    const right = 18;
    const top = 18;
    const bottom = 42;
    const plotWidth = chartWidth - left - right;
    const plotHeight = chartHeight - top - bottom;
    const maxValue = Math.max(total || 0, 1);
    const step = data.length > 1 ? plotWidth / (data.length - 1) : plotWidth;
    const points = data.map((item, index) => {
      const x = data.length === 1 ? left + plotWidth / 2 : left + index * step;
      const y = top + plotHeight - (item.value / maxValue) * plotHeight;
      return { x, y, ...item };
    });
    const linePoints = points.map((point) => `${point.x},${point.y}`).join(" ");
    const areaPoints = `${left},${top + plotHeight} ${linePoints} ${points.at(-1)?.x ?? left},${top + plotHeight}`;
    const periodTotal = data.reduce((sum, item) => sum + item.value, 0);

    return (
      <div className="card revenue-chart-card">
        <div className="chart-card-header">
          <div>
            <p className="chart-kicker">Revenue overview</p>
            <h3>{title}</h3>
          </div>
          <div className="chart-period-total">
            <span>Period total</span>
            <strong>
              {valuePrefix}
              {periodTotal.toFixed(2)}
            </strong>
          </div>
        </div>

        <div className="revenue-chart-wrap">
          <svg
            className="revenue-chart"
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            role="img"
            aria-label={title}
          >
            <defs>
              <linearGradient id="revenueArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff9a42" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#ff9a42" stopOpacity="0.02" />
              </linearGradient>
              <filter
                id="pointGlow"
                x="-100%"
                y="-100%"
                width="300%"
                height="300%"
              >
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {[0, 1, 2, 3, 4].map((stepIndex) => {
              const y = top + (plotHeight / 4) * stepIndex;
              const labelValue = maxValue - (maxValue / 4) * stepIndex;
              return (
                <g key={stepIndex}>
                  <line
                    className="chart-grid-line"
                    x1={left}
                    y1={y}
                    x2={chartWidth - right}
                    y2={y}
                  />
                  <text
                    className="chart-axis-label y-label"
                    x={left - 12}
                    y={y + 4}
                    textAnchor="end"
                  >
                    {valuePrefix}
                    {Math.round(labelValue)}
                  </text>
                </g>
              );
            })}

            <polygon className="revenue-area" points={areaPoints} />
            <polyline className="revenue-line-shadow" points={linePoints} />
            <polyline className="revenue-line" points={linePoints} />

            {points.map((point) => (
              <g className="revenue-point" key={point.label}>
                <circle
                  className="revenue-point-hit"
                  cx={point.x}
                  cy={point.y}
                  r="10"
                />
                <circle
                  className="revenue-point-dot"
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  filter="url(#pointGlow)"
                />
                <g
                  className="revenue-tooltip"
                  transform={`translate(${point.x}, ${point.y - 15})`}
                >
                  <rect x="-38" y="-30" width="76" height="24" rx="7" />
                  <text x="0" y="-14" textAnchor="middle">
                    {valuePrefix}
                    {point.value.toFixed(2)}
                  </text>
                </g>
                <text
                  className="chart-axis-label x-label"
                  x={point.x}
                  y={chartHeight - 10}
                  textAnchor="middle"
                >
                  {point.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="chart-card-header">
        <h3>{title}</h3>
        <span className="chart-icon" aria-hidden="true">
          <ChartNoAxesColumnIncreasing size={18} strokeWidth={1.8} />
        </span>
      </div>
      {data.map((item) => (
        <div className="bar-row" key={item.label}>
          <span className="bar-label">{item.label}</span>
          <div className="bar-track">
            <div
              className="bar"
              style={{ width: total ? `${(item.value / total) * 100}%` : "0%" }}
            />
          </div>
          <span className="bar-value">
            {valuePrefix}
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}
