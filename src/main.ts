import './style.css'
import {
    createDiagram,
    attachDiagramPalette,
    ControlsComponent, ExportControlsComponent,
    type BrowserElement
} from "@visuallyjs/browser-ui"

import {FlowchartInspector} from "./inspector.ts";
import diagramOptions from "./diagram-options.ts";

// create a diagram
const diagram = createDiagram(document.querySelector<HTMLDivElement>('.vjs-flowchart-canvas')!, diagramOptions)

// attach inspector
new FlowchartInspector(diagram, document.querySelector<HTMLDivElement>('.vjs-flowchart-inspector')!)

// attach palette
attachDiagramPalette(diagram, document.querySelector<HTMLDivElement>('.vjs-flowchart-palette')!)

// add controls and export controls components
new ControlsComponent(document.querySelector<BrowserElement>(".vjs-flowchart-controls")!, diagram.$ui)
new ExportControlsComponent(document.querySelector<BrowserElement>(".vjs-flowchart-export-controls")!, diagram.$ui)

// load data
diagram.load({url:"/dataset.json"})
