sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zfifixedasset/test/integration/pages/FileList",
	"zfifixedasset/test/integration/pages/FileObjectPage",
	"zfifixedasset/test/integration/pages/FixedAssetsObjectPage"
], function (JourneyRunner, FileList, FileObjectPage, FixedAssetsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zfifixedasset') + '/test/flp.html#app-preview',
        pages: {
			onTheFileList: FileList,
			onTheFileObjectPage: FileObjectPage,
			onTheFixedAssetsObjectPage: FixedAssetsObjectPage
        },
        async: true
    });

    return runner;
});

