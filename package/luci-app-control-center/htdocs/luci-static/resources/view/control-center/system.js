'use strict';
'require view';
'require fs';

return view.extend({
	load: function() {
		return fs.exec('/usr/libexec/control-center', ['overlay']);
	},
	render: function(out) {
		var pre = E('pre', {}, [ out || '' ]);
		var btn = E('button', {
			'class': 'btn cbi-button-action',
			'click': function() {
				fs.exec('/usr/libexec/control-center', ['backup']).then(function(r) {
					alert(_('备份文件：') + r);
				});
			}
		}, _('备份 /etc/config'));
		return E([], [pre, btn]);
	}
});
