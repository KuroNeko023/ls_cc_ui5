sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";
 
    return Controller.extend("retingtrend.demo.ratingtrend.controller.View1", {
        onInit: function () {
            this.getView().setModel(new JSONModel({
                value: 4,
                maxValue: 5
            }));
        },
 
        onRatingChange: function (oEvent) {
            MessageToast.show("New value: " + oEvent.getParameter("value"));
        }
    });
});
