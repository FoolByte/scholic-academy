-- Fix orphaned foreign key data for CardGrid block version tables

-- Option 1: Delete orphaned rows in child table
DELETE FROM "_pages_v_blocks_card_grid_cards"
WHERE "_parent_id" NOT IN (
  SELECT "id" FROM "_pages_v_blocks_card_grid"
);

-- Option 2 (alternative): Clean up all CardGrid version data
-- DELETE FROM "_pages_v_blocks_card_grid_cards";
-- DELETE FROM "_pages_v_blocks_card_grid";
