ALTER TABLE "tb_characters"
ADD COLUMN IF NOT EXISTS "photo_path" TEXT,
ADD COLUMN IF NOT EXISTS "background_story" TEXT;

ALTER TABLE "chapters"
ADD COLUMN IF NOT EXISTS "summary" TEXT;
