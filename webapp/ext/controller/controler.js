sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
        /**
         * Generated event handler.
         *
         * @param oContext the context of the page on which the event was fired. `undefined` for list report page.
         * @param aSelectedContexts the selected contexts of the table rows.
         */
        downloadTemplate: function(oContext, aSelectedContexts) {
            //MessageToast.show("Custom handler invoked.");
            //  var sPath = sap.ui.require.toUrl("lo05matupload/template/Material_Upload_Template.xlsx");
              //  var sRootPath = jQuery.sap.getModulePath("zlo0503matupl");lo05_matupload/webapp/template/Template_Material_Upload.xlsx
             //   var sPath = sRootPath + "./template/Material_Upload_Template.xlsx";
            var sUrl = sap.ui.require.toUrl("zfifixedasset/template/TemplateFixedAssets.xlsx");
            sap.m.URLHelper.redirect(sUrl);
               
        }
    };
});