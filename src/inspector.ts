import {
    Base,
    isNode,
    isEdge,
    VanillaInspector,
    Diagram
} from "@visuallyjs/browser-ui"

import {
    LINE_WIDTHS,
    PROPERTY_COLOR,
    PROPERTY_FILL,
    PROPERTY_LABEL,
    PROPERTY_LINE_STYLE, PROPERTY_LINE_WIDTH, PROPERTY_MARKERS,
    PROPERTY_OUTLINE, PROPERTY_OUTLINE_WIDTH
} from "./constants"

const TMPL_NODE_INSPECTOR = "tmplNodeInspector"
const TMPL_EDGE_INSPECTOR = "tmplEdgeInspector"

const inspectorTemplates = {
    [TMPL_NODE_INSPECTOR] : `
            <div class="vjs-flowchart-inspector">
                <div class="vjs-inspector-section">
                    <div>Label</div>
                    <input type="text" vjs-att="${PROPERTY_LABEL}" vjs-focus/>
                </div>

                <div class="vjs-inspector-section">
                    <div>Fill Color</div>
                    <vjs-color vjs-att="${PROPERTY_FILL}"/>
                </div>

                <div class="vjs-inspector-section">
                    <div>Text Color</div>
                    <vjs-color vjs-att="${PROPERTY_COLOR}"/>
                </div>

                <div class="vjs-inspector-section">
                    <div>Outline Color</div>
                    <vjs-color vjs-att="${PROPERTY_OUTLINE}"/>
                </div>
                <div class="vjs-inspector-section">
                <div>Outline width</div>
                <select vjs-att="${PROPERTY_OUTLINE_WIDTH}" vjs-datatype="integer">
                    <r-each in="$context.LINE_WIDTHS">
                        <option value="{{$value}}">{{$data}}</option>
                        </r-each>
                </select>
            </div>

            </div>`,
    [TMPL_EDGE_INSPECTOR] : `
            <div class="vjs-flowchart-inspector">
                <div class="vjs-inspector-section">
                    <div>Label</div>
                    <input type="text" vjs-att="${PROPERTY_LABEL}"/>
                </div>
                <div class="vjs-inspector-section">
                    <div>Line style</div>
                    <vjs-edge-type vjs-att="${PROPERTY_LINE_STYLE}"/>
                </div>
                <div class="vjs-inspector-section">
                    <div>Markers</div>
                    <vjs-edge-type vjs-att="${PROPERTY_MARKERS}"/>
                </div>
                <div class="vjs-inspector-section">
                    <div>Color</div>
                    <vjs-color vjs-att="${PROPERTY_COLOR}"/>
                </div>
                <div class="vjs-inspector-section">
                    <div>Line width</div>
                    <select vjs-att="${PROPERTY_LINE_WIDTH}" vjs-datatype="integer">
                        <r-each in="$context.LINE_WIDTHS">
                        <option value="{{$value}}">{{$data}}</option>
                        </r-each>
                    </select>
                </div>
            </div>`
}

/**
 * Inspector for nodes/edges. We extend `VanillaInspector` here and provide a resolver to get an appropriate
 * template based on whether the inspector is editing a node/nodes or an edge.
 */
export class FlowchartInspector extends VanillaInspector {

    constructor(diagram:Diagram, container:HTMLElement) {
        super({
            ui:diagram.$ui,
            container,
            templateResolver:(obj:Base) => {
                if (isNode(obj)) {
                    return obj.type === 'label' ? `<div class="vjs-flowchart-inspector"><label>Text<input type="text" vjs-att="text" vjs-focus/></label><label><input type="checkbox" vjs-att="scaled"/>Scaled</label><label>Background Color<vjs-color vjs-att="fill"/></label><label>Text Color<vjs-color vjs-att="color"/></label></div>` : inspectorTemplates[TMPL_NODE_INSPECTOR]
                } else if (isEdge(obj)) {
                    return inspectorTemplates[TMPL_EDGE_INSPECTOR]
                } else {
                    return ""
                }
            },
            context:{
                LINE_WIDTHS
            }
        })

    }
}
