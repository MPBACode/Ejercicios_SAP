/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["ns/invoices/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
