-- Run from this project folder in DuckDB.
-- These are published BTS/DOT aggregates, not reconstructed flight-level records.
CREATE OR REPLACE VIEW national_monthly_atcr AS
SELECT * FROM read_csv_auto('data/national-monthly-2026.csv', header = true);

CREATE OR REPLACE VIEW carrier_october_atcr AS
SELECT * FROM read_csv_auto('data/carrier-performance-october-2026.csv', header = true);

CREATE OR REPLACE VIEW airport_ytd_rank AS
SELECT * FROM read_csv_auto('data/airport-ranking-ytd-october-2026.csv', header = true);

CREATE OR REPLACE VIEW delay_cause_october AS
SELECT * FROM read_csv_auto('data/delay-minutes-october-2026.csv', header = true);
