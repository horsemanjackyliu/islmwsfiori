sap.ui.define([
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], function (Fragment, JSONModel, MessageBox) {
    "use strict";

    var _oSuggestRouteDialog = null;

    return {
        suggestRouteWithAI: function (oBindingContext) {
            var oView = this._view;
            var oModel = oBindingContext.getModel();

            var oFunctionContext = oModel.bindContext(
                "com.sap.gateway.srvd.zsrv_dn_001.v0001.suggestRoute(...)",
                oBindingContext
            );

            oFunctionContext.execute().then(function () {
                var oResult = oFunctionContext.getBoundContext().getObject();

                var oResultModel = new JSONModel({
                    routInfo: oResult.routInfo || "",
                    shipFromInfo: oResult.shipFromInfo || "",
                    shipItemInfo: oResult.shipItemInfo || "",
                    shipToInfo: oResult.shipToInfo || ""
                });

                if (_oSuggestRouteDialog) {
                    _oSuggestRouteDialog.setModel(oResultModel, "suggestRoute");
                    _oSuggestRouteDialog.open();
                } else {
                    Fragment.load({
                        id: oView.getId(),
                        name: "project1.ext.fragment.SuggestRouteDialog",
                        controller: {
                            onCloseSuggestRouteDialog: function () {
                                _oSuggestRouteDialog.close();
                            }
                        }
                    }).then(function (oDialog) {
                        _oSuggestRouteDialog = oDialog;
                        // oView.addDependent(oDialog);
                        oDialog.setModel(oResultModel, "suggestRoute");
                        oDialog.open();
                    });
                }
            }).catch(function (oError) {
                MessageBox.error(oError.message || "Failed to call suggestRoute.");
            });
        }
    };
});
