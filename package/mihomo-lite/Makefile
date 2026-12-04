include $(TOPDIR)/rules.mk

PKG_NAME:=mihomo-lite
PKG_VERSION:=0.1.0
PKG_RELEASE:=1
PKG_LICENSE:=MIT
include $(INCLUDE_DIR)/package.mk

define Package/mihomo-lite
  SECTION:=net
  CATEGORY:=Network
  TITLE:=Mihomo transparent proxy service (external core)
  DEPENDS:=+curl +kmod-tun
  PKGARCH:=all
endef

define Package/mihomo-lite/conffiles
/etc/config/mihomo-lite
endef

define Package/mihomo-lite/install
	$(INSTALL_DIR) $(1)/etc/init.d $(1)/etc/config $(1)/usr/libexec $(1)/etc/uci-defaults
	$(INSTALL_BIN) ./files/etc/init.d/mihomo-lite.init $(1)/etc/init.d/mihomo-lite
	$(INSTALL_CONF) ./files/etc/config/mihomo-lite.conf $(1)/etc/config/mihomo-lite
	$(INSTALL_BIN) ./files/usr/libexec/mihomo-lite-update $(1)/usr/libexec/mihomo-lite-update
	$(INSTALL_BIN) ./files/etc/uci-defaults/90-mihomo-lite-external $(1)/etc/uci-defaults/90-mihomo-lite-external
endef

define Build/Prepare
	mkdir -p $(PKG_BUILD_DIR)
endef

define Build/Compile
endef

$(eval $(call BuildPackage,mihomo-lite))
