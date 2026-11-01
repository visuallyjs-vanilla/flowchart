import {BASIC_SHAPES, CONNECTOR_TYPE_ORTHOGONAL, FLOWCHART_SHAPES, type BrowserElement, type DiagramOptions, FlowchartBasicEdgeMappings } from "@visuallyjs/browser-ui";

const options:DiagramOptions = {
    zoomToFit:true,
    edges:{
        avoidVertices:true,
        propertyMappings:FlowchartBasicEdgeMappings({lineThickness:true}),
        allowUnattached:true,
        connector:{
            type:CONNECTOR_TYPE_ORTHOGONAL,
            options:{
                cornerRadius:10
            }
        },
        showLabels:true
    },
    cells:{
        rotationStops:4,
    },
    grid:{
        size:{
            width:50,
            height:50
        }
    },
    lasso:true,
    beforeStartConnect:() => {
        return { markers:"targetArrow" }
    },
    shapes:[FLOWCHART_SHAPES, BASIC_SHAPES],
    miniview:{
        container:document.querySelector<BrowserElement>(".vjs-flowchart-miniview")!
    }

}

export default options
