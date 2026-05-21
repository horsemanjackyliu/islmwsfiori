sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/ZDN_HEADER_001List",
	"project1/test/integration/pages/ZDN_HEADER_001ObjectPage",
	"project1/test/integration/pages/ZDN_ITEM_001ObjectPage"
], function (JourneyRunner, ZDN_HEADER_001List, ZDN_HEADER_001ObjectPage, ZDN_ITEM_001ObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onTheZDN_HEADER_001List: ZDN_HEADER_001List,
			onTheZDN_HEADER_001ObjectPage: ZDN_HEADER_001ObjectPage,
			onTheZDN_ITEM_001ObjectPage: ZDN_ITEM_001ObjectPage
        },
        async: true
    });

    return runner;
});

