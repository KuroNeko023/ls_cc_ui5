sap.ui.define([
    "sap/ui/core/Element"
], function (Element) {
    "use strict";
 
    return Element.extend("demo.control.TrendPoint", {
        metadata: {
            properties: {
                period: { type: "string" },
                score: { type: "float" }
            }
        }
    });
});
