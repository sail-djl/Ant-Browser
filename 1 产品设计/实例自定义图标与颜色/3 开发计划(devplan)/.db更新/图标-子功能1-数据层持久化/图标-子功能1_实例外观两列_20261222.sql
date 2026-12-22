-- 图标-子功能1_实例外观两列
-- 来源：开发计划v1-实例自定义图标与颜色 §五 / FRD §5.1（迁移 v35）
-- 日期：2026-12-22
-- 状态：已执行（2026-12-22 随自编译包安装后由应用启动迁移自动执行，实测 schema_migrations max=35）
-- 执行环境：Ant-Browser 桌面端内置 SQLite（data/app.db），应用启动期 Migrate() 按版本递增执行，幂等
-- 口径说明：存量行取默认 '' = 未配置外观，无数据订正；duplicate column 由 applyMigration 容错、Reconcile 缺列自愈兜底
-- 回滚语句（如需回退，回退前须结束 ant-chrome.exe 并备份 app.db）：
--   ALTER TABLE browser_profiles DROP COLUMN icon;
--   ALTER TABLE browser_profiles DROP COLUMN color;
--   注意：SQLite DROP COLUMN 要求列未被索引/约束引用；回滚后需同步回退代码版本，避免读写列不存在

ALTER TABLE browser_profiles ADD COLUMN icon  TEXT NOT NULL DEFAULT '';
ALTER TABLE browser_profiles ADD COLUMN color TEXT NOT NULL DEFAULT '';
