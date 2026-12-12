import { useState } from 'react';

interface Table {
  id: string;
  caption: string;
  columns: string[];
  rows: (string | number)[][];
}
type Point = number | { x: number; y: number };
interface Chart {
  id: string;
  caption: string;
  config: {
    type: 'bar' | 'line' | 'scatter';
    data: { labels?: string[]; datasets: { label: string; data: Point[] }[] };
    options: { scales: { x: { title: { text: string } }; y: { title: { text: string }; max?: number } } };
  };
}

export interface Materials {
  tables?: Table[];
  charts?: Chart[];
  figureDescriptions?: { id: string; caption: string; description: string }[];
}

function DataTable({ table }: { table: Table }) {
  return <div className="data-scroll" tabIndex={0} role="region" aria-label={table.caption}>
    <table><caption>{table.caption}</caption>
      <thead><tr>{table.columns.map((col, j) => <th key={j} scope="col">{col}</th>)}</tr></thead>
      <tbody>{table.rows.map((row, j) => <tr key={j}>{row.map((cell, k) => <td key={k}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

function Bars({ labels, values, max }: { labels: string[]; values: number[]; max: number }) {
  return <ul className="context-bars">{values.map((value, i) =>
    <li key={i}><span>{labels[i]}</span><div className="bar-track" aria-hidden="true">
      <i style={{width: (100 * value / max) + '%'}} /></div><b>{value}</b></li>)}</ul>;
}

function LinePlot({ chart, seriesIndex, max }: { chart: Chart; seriesIndex: number; max: number }) {
  const { data, options, type } = chart.config;
  const points = data.datasets[seriesIndex].data.map((p, i) => typeof p === 'number' ? { x: i, y: p } : p);
  const xs = data.datasets.flatMap(s => s.data.map((p, i) => typeof p === 'number' ? i : p.x));
  const first = Math.min(...xs), last = Math.max(...xs);
  const x = (v: number) => 38 + (v - first) / (last - first || 1) * 312;
  const y = (v: number) => 106 - v / max * 92;
  return <>
    <svg viewBox="0 0 380 136" className="context-line" role="img" aria-label={data.datasets[seriesIndex].label + ' by ' + options.scales.x.title.text}>
      {[0, max / 2, max].map(value => <g key={value}>
        <line x1="38" x2="350" y1={y(value)} y2={y(value)} className="plot-grid"/>
        <text x="32" y={y(value)+4} textAnchor="end">{+value.toPrecision(3)}</text></g>)}
      {type === 'line' && <polyline points={points.map(p => x(p.x) + ',' + y(p.y)).join(' ')} fill="none" stroke="var(--season-ink)" strokeWidth="2"/>}
      {points.map((p, i) => <g key={i}>
        <circle cx={x(p.x)} cy={y(p.y)} r="4" fill="#bef264"><title>{(data.labels?.[i] ?? p.x) + ': ' + p.y}</title></circle>
        <text x={x(p.x)} y="125" textAnchor="middle">{data.labels ? i+1 : p.x}</text>
      </g>)}
    </svg>
    <p className="plot-axis">{options.scales.x.title.text}</p>
    {data.labels && <ol className="plot-categories">{data.labels.map((v,i)=><li key={i}>{i+1}. {v}</li>)}</ol>}
  </>;
}

function SourceChart({ chart }: { chart: Chart }) {
  const [seriesIndex, setSeriesIndex] = useState(0);
  const { data, options, type } = chart.config;
  const series = data.datasets[seriesIndex];
  const getY = (p: Point) => typeof p === 'number' ? p : p.y;
  const max = Math.max(options.scales.y.max ?? 0, ...data.datasets.flatMap(s => s.data.map(getY))) || 1;
  const rows = data.datasets.flatMap(s => s.data.map((p, i) => [s.label, typeof p === 'number' ? data.labels?.[i] ?? i : p.x, getY(p)]));
  const table = { ...chart, columns: ['Series', options.scales.x.title.text, options.scales.y.title.text], rows };
  return <figure className="context-figure"><figcaption>{chart.caption}</figcaption>
    {data.datasets.length > 1 && <select className="plot-select" aria-label="Measurement series" value={seriesIndex}
      onChange={e => setSeriesIndex(Number(e.target.value))}>{data.datasets.map((s, i) => <option key={i} value={i}>{s.label}</option>)}</select>}
    <p className="plot-axis">{options.scales.y.title.text}</p>
    {type === 'bar' ? <Bars labels={data.labels ?? []} values={series.data.map(getY)} max={max} />
      : <LinePlot chart={chart} seriesIndex={seriesIndex} max={max} />}
    <details className="raw-data"><summary>Chart data</summary><DataTable table={table} /></details>
  </figure>;
}

function ChromatographyPlate({ table }: { table: Table }) {
  return <figure className="context-figure">
    <figcaption>{table.caption}</figcaption>
    <div className="tlc-plate" role="img" aria-label="Thin-layer chromatography plate showing each fraction’s observed Rf values. Exact values are listed below.">
      <div className="tlc-axis"><span>Front · 1</span><span>Origin · 0</span></div>
      {table.rows.map((row, i) => <div className="tlc-lane" key={i}>
        {String(row[1]).match(/0\.\d+/g)?.map(value =>
          <i key={value} style={{bottom: (Number(value) * 100) + '%'}} />)}
        <span>{i + 1}</span>
      </div>)}
    </div>
    <ol className="plot-categories">{table.rows.map((r,i)=><li key={i}>{i+1}. {r[0]} · {r[1]}</li>)}</ol>
  </figure>;
}

// Only chart complete numeric columns. Preserve qualified measurements such as "<5" in the table.
function TablePlot({ table }: { table: Table }) {
  const columns = table.columns.map((label, index) => ({ label, index }))
    .filter(({index}) => index > 0 && table.rows.length > 1 && table.rows.every(row => /^\d+(\.\d+)?$/.test(String(row[index]))));
  const [selected, setSelected] = useState(0);
  if (table.columns[1] === 'Observed spots by Rf') return <ChromatographyPlate table={table}/>;
  if (!columns.length) return <DataTable table={table} />;
  const column = columns[selected];
  const values = table.rows.map(row => Number(row[column.index]));
  return <figure className="context-figure"><figcaption>{table.caption}</figcaption>
    {columns.length > 1 ? <select className="plot-select" aria-label="Measurement column" value={selected} onChange={e => setSelected(Number(e.target.value))}>
      {columns.map((c,i) => <option key={c.index} value={i}>{c.label}</option>)}
    </select> : <p className="plot-axis">{column.label}</p>}
    <Bars labels={table.rows.map(row => String(row[0]))} values={values} max={Math.max(...values) || 1}/>
    <details className="raw-data"><summary>Full table</summary><DataTable table={table}/></details>
  </figure>;
}

export function QuestionMaterials({ material }: { material: Materials }) {
  return <>
    {material.charts?.map(chart => <SourceChart key={chart.id} chart={chart}/>)}
    {material.tables?.map(table => material.charts?.length ? <DataTable key={table.id} table={table}/>
      : <TablePlot key={table.id} table={table}/>)}
    {material.figureDescriptions?.map(fig => <figure key={fig.id} className="my-3 text-sm">
      <figcaption className="font-semibold">{fig.caption}</figcaption>
      <p>{fig.description}</p>
    </figure>)}
  </>;
}
