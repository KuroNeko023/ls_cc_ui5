sap.ui.define([
    "sap/ui/core/Control"
], function (Control) {
    "use strict";
 
    return Control.extend("demo.control.RatingTrend", {
 
        metadata: {
            properties: {
                value: { type: "float", defaultValue: 0 },
                maxValue: { type: "int", defaultValue: 5 }
            },
            aggregations: {
                trend: { type: "demo.control.TrendPoint", multiple: true, singularName: "trend" }
            },
            events: {
                change: {
                    parameters: {
                        value: { type: "float" }
                    }
                }
            }
        },
 
        init: function () {
            Control.prototype.init.apply(this, arguments);
            // Example: internal state or a ResizeObserver could be set up here.
        },
 
        renderer: {
            apiVersion: 2,
            render: function (oRm, oControl) {
                var iValue = Math.round(oControl.getValue());
                var iMax = oControl.getMaxValue();
 
                oRm.openStart("div", oControl);
                oRm.class("demoRatingTrend");
                oRm.attr("role", "slider");
                oRm.attr("tabindex", "0");
                oRm.attr("aria-valuemin", "0");
                oRm.attr("aria-valuemax", String(iMax));
                oRm.attr("aria-valuenow", String(iValue));
                oRm.attr("aria-valuetext", iValue + " of " + iMax);
                oRm.openEnd();
 
                // Stars — driven by the value / maxValue properties
                oRm.openStart("span");
                oRm.class("demoRatingTrendStars");
                oRm.openEnd();
                for (var i = 1; i <= iMax; i++) {
                    oRm.openStart("span");
                    oRm.class("demoRatingTrendStar");
                    oRm.class(i <= iValue ? "demoRatingTrendStarFilled" : "demoRatingTrendStarEmpty");
                    oRm.attr("data-index", i);
                    oRm.openEnd();
                    oRm.text("★");
                    oRm.close("span");
                }
                oRm.close("span");
 
                // Sparkline — driven by the trend aggregation
                var aTrend = oControl.getTrend();
                if (aTrend.length > 0) {
                    var iWidth = 80, iHeight = 24;
                    var aScores = aTrend.map(function (oPt) { return oPt.getScore(); });
                    var fMax = Math.max.apply(null, aScores);
                    var fMin = Math.min.apply(null, aScores);
                    var fRange = (fMax - fMin) || 1;
 
                    var aPoints = aTrend.map(function (oPt, idx) {
                        var x = (idx / (aTrend.length - 1 || 1)) * iWidth;
                        var y = iHeight - ((oPt.getScore() - fMin) / fRange) * iHeight;
                        return x.toFixed(1) + "," + y.toFixed(1);
                    });
 
                    oRm.openStart("svg");
                    oRm.class("demoRatingTrendSpark");
                    oRm.attr("viewBox", "0 0 " + iWidth + " " + iHeight);
                    oRm.openEnd();
                    oRm.voidStart("polyline");
                    oRm.attr("points", aPoints.join(" "));
                    oRm.attr("fill", "none");
                    oRm.voidEnd();
                    oRm.close("svg");
                }
 
                oRm.close("div");
            }
        },
 
        onAfterRendering: function () {
            this.$().find(".demoRatingTrendStar").on("click", function (oEvent) {
                var iIndex = parseInt(jQuery(oEvent.currentTarget).attr("data-index"), 10);
                this.setValue(iIndex);
                this.fireChange({ value: iIndex });
            }.bind(this));
        },
 
        onsapincrease: function (oEvent) {
            this._changeBy(1);
            oEvent.preventDefault();
        },
 
        onsapdecrease: function (oEvent) {
            this._changeBy(-1);
            oEvent.preventDefault();
        },
 
        _changeBy: function (iDelta) {
            var iNew = Math.min(this.getMaxValue(), Math.max(0, this.getValue() + iDelta));
            this.setValue(iNew);
            this.fireChange({ value: iNew });
        },
 
        exit: function () {
            // Aggregated TrendPoint elements are destroyed automatically by the framework.
            if (Control.prototype.exit) {
                Control.prototype.exit.apply(this, arguments);
            }
        }
    });
});
