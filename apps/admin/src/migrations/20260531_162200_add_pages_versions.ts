import { MigrateDownArgs, MigrateUpArgs, sql } from "@payloadcms/db-sqlite";

/** Adds draft/version schema required after enabling versions.drafts on Pages. */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  try {
    await db.run(sql`ALTER TABLE \`pages\` ADD COLUMN \`_status\` text DEFAULT 'draft'`);
  } catch {
    // Column already exists (e.g. from dev push).
  }

  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`pages__status_idx\` ON \`pages\` (\`_status\`)`,
  );
  await db.run(
    sql`UPDATE \`pages\` SET \`_status\` = 'published' WHERE \`status\` = 'published' AND (\`_status\` IS NULL OR \`_status\` = 'draft')`,
  );
  await db.run(sql`UPDATE \`pages\` SET \`_status\` = 'draft' WHERE \`_status\` IS NULL`);

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_title\` text,
  	\`version_slug\` text,
  	\`version_status\` text DEFAULT 'draft',
  	\`version_meta_title\` text,
  	\`version_meta_description\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	\`autosave\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null
  )`);

  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_pages_v_parent_idx\` ON \`_pages_v\` (\`parent_id\`)`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_version_version_slug_idx\` ON \`_pages_v\` (\`version_slug\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_version_version_updated_at_idx\` ON \`_pages_v\` (\`version_updated_at\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_version_version_created_at_idx\` ON \`_pages_v\` (\`version_created_at\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_version_version__status_idx\` ON \`_pages_v\` (\`version__status\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_created_at_idx\` ON \`_pages_v\` (\`created_at\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_updated_at_idx\` ON \`_pages_v\` (\`updated_at\`)`,
  );
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_pages_v_latest_idx\` ON \`_pages_v\` (\`latest\`)`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_autosave_idx\` ON \`_pages_v\` (\`autosave\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text DEFAULT 'ENGINEERING PROGRESS',
  	\`headline\` text DEFAULT 'Empowering Tomorrow',
  	\`body\` text DEFAULT 'As an innovative and solution-oriented company, we are dedicated to enhancing the quality of life and fostering a better world through cutting-edge technologies and advanced engineering solutions.',
  	\`cta_label\` text DEFAULT 'Explore Our Work',
  	\`cta_url\` text DEFAULT '#fields',
  	\`background_id\` integer,
  	\`image_seed\` text DEFAULT 'powerplant',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`background_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_hero_order_idx\` ON \`_pages_v_blocks_hero\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_hero_parent_id_idx\` ON \`_pages_v_blocks_hero\` (\`_parent_id\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_hero_path_idx\` ON \`_pages_v_blocks_hero\` (\`_path\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_hero_background_idx\` ON \`_pages_v_blocks_hero\` (\`background_id\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_news_slider\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`background_seed\` text DEFAULT 'powerplant',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_news_slider_order_idx\` ON \`_pages_v_blocks_news_slider\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_news_slider_parent_id_idx\` ON \`_pages_v_blocks_news_slider\` (\`_parent_id\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_news_slider_path_idx\` ON \`_pages_v_blocks_news_slider\` (\`_path\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_news_slider_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_seed\` text DEFAULT 'engineering',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_news_slider\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_news_slider_items_order_idx\` ON \`_pages_v_blocks_news_slider_items\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_news_slider_items_parent_id_idx\` ON \`_pages_v_blocks_news_slider_items\` (\`_parent_id\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_fields_of_activity\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`intro\` text DEFAULT 'MAPNA plays a leading role in various industrial fields by utilizing its unparalleled engineering potential.',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_fields_of_activity_order_idx\` ON \`_pages_v_blocks_fields_of_activity\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_fields_of_activity_parent_id_idx\` ON \`_pages_v_blocks_fields_of_activity\` (\`_parent_id\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_fields_of_activity_path_idx\` ON \`_pages_v_blocks_fields_of_activity\` (\`_path\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_fields_of_activity_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`href\` text DEFAULT '#',
  	\`image_seed\` text DEFAULT 'turbine',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_fields_of_activity\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_fields_of_activity_cards_order_idx\` ON \`_pages_v_blocks_fields_of_activity_cards\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_fields_of_activity_cards_parent_id_idx\` ON \`_pages_v_blocks_fields_of_activity_cards\` (\`_parent_id\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_explore_grid\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_explore_grid_order_idx\` ON \`_pages_v_blocks_explore_grid\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_explore_grid_parent_id_idx\` ON \`_pages_v_blocks_explore_grid\` (\`_parent_id\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_explore_grid_path_idx\` ON \`_pages_v_blocks_explore_grid\` (\`_path\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_explore_grid_tiles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`subtitle\` text,
  	\`href\` text DEFAULT '#',
  	\`image_seed\` text DEFAULT 'turbine',
  	\`badge\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_explore_grid\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_explore_grid_tiles_order_idx\` ON \`_pages_v_blocks_explore_grid_tiles\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_explore_grid_tiles_parent_id_idx\` ON \`_pages_v_blocks_explore_grid_tiles\` (\`_parent_id\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_stats_order_idx\` ON \`_pages_v_blocks_stats\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_stats_parent_id_idx\` ON \`_pages_v_blocks_stats\` (\`_parent_id\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_stats_path_idx\` ON \`_pages_v_blocks_stats\` (\`_path\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_stats_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`value\` numeric,
  	\`suffix\` text DEFAULT '',
  	\`label\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_stats\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_stats_items_order_idx\` ON \`_pages_v_blocks_stats_items\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_stats_items_parent_id_idx\` ON \`_pages_v_blocks_stats_items\` (\`_parent_id\`)`,
  );

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_pages_v_blocks_leadership_quote\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`quote\` text DEFAULT 'Our mission is to develop projects that transcend time and geography, improving environmental, social, and economic conditions while paving the way for a sustainable future for generations to come.',
  	\`name\` text DEFAULT 'Mohammad Owliya',
  	\`title\` text DEFAULT 'President, MAPNA Group',
  	\`photo_id\` integer,
  	\`image_seed\` text DEFAULT 'portrait',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  )`);
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_leadership_quote_order_idx\` ON \`_pages_v_blocks_leadership_quote\` (\`_order\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_leadership_quote_parent_id_idx\` ON \`_pages_v_blocks_leadership_quote\` (\`_parent_id\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_leadership_quote_path_idx\` ON \`_pages_v_blocks_leadership_quote\` (\`_path\`)`,
  );
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`_pages_v_blocks_leadership_quote_photo_idx\` ON \`_pages_v_blocks_leadership_quote\` (\`photo_id\`)`,
  );
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_leadership_quote\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_stats_items\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_stats\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_explore_grid_tiles\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_explore_grid\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_fields_of_activity_cards\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_fields_of_activity\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_news_slider_items\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_news_slider\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v_blocks_hero\``);
  await db.run(sql`DROP TABLE IF EXISTS \`_pages_v\``);
}
