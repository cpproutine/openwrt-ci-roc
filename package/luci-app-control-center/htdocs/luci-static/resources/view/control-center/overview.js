'use strict';
'require view';
'require fs';

return view.extend({
	load: function() {
		return fs.exec('/usr/libexec/control-center', ['status']);
	},
	render: function(out) {
		var d = {};
		try { d = JSON.parse(out || '{}'); } catch (e) {}

		var rows = [
			[_('IPTV (rtp2httpd)'), d.iptv || '?'],
			[_('去广告 (adblock-fast)'), d.adblock || '?'],
			[_('科学 (mihomo-lite)'), d.proxy || '?'],
			[_('overlay 可用'), ((d.overlay_free_kb || 0) / 1024).toFixed(1) + ' MiB']
		];

		var body = E('div', { 'class': 'cbi-section' }, rows.map(function(r) {
			return E('div', { 'class': 'cbi-value' }, [
				E('label', { 'class': 'cbi-value-title' }, r[0]),
				E('div', { 'class': 'cbi-value-field' }, r[1])
			]);
		}));

		var act = function(cmd) {
			return function() { fs.exec('/usr/libexec/control-center', [cmd]); };
		};

		var btns = E('div', { 'class': 'cbi-page-actions' }, [
			E('button', { 'class': 'btn cbi-button-action', 'click': act('iptv-restart') }, _('重启 IPTV')),
			E('button', { 'class': 'btn cbi-button-action', 'click': act('adblock-update') }, _('更新广告规则')),
			E('button', { 'class': 'btn cbi-button-action', 'click': act('proxy-update') }, _('更新订阅')),
			E('button', { 'class': 'btn cbi-button-action', 'click': act('proxy-restart') }, _('重启代理'))
		]);

		return E([], [body, btns]);
	}
});
