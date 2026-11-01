import './style.css'
import {
    createDiagram,
    attachDiagramPalette,
    ControlsComponent, SvgExportComponent,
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
new SvgExportComponent(document.querySelector<BrowserElement>(".vjs-flowchart-export-controls")!, diagram.$ui,{imageOptions:{dimensions:[{width:3000},{width:1200},{width:800}]}})

// load data
diagram.load({url:"/dataset.json"})
