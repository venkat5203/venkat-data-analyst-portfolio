# Airline Operations & Service Quality Analytics — 2026

**[Open the visual case study](https://venkat-data-analyst-portfolio.vercel.app/?view=airline-project)** · [GitHub profile](https://github.com/venkat5203) · [Portfolio](https://venkat-data-analyst-portfolio.vercel.app)

**Data Analyst case study | U.S. DOT / Bureau of Transportation Statistics | Reporting through October 2026**

## Business problem
Airline operations teams need to understand where punctuality is weaker, which carrier networks experience greater disruption exposure, how airport reliability varies and which delay categories warrant deeper operational investigation.

This project turns official published airline-performance tables into an operations scorecard, comparable-period analysis and executive dashboard.

## Scope and official source
The analysis covers reportable U.S. domestic scheduled-service operations in the December 2026 Air Travel Consumer Report and supporting BTS airport/carrier workbooks. October 2026 was the latest published flight-delay month available at the 28 December 2026 project cut-off.

- [December 2026 Air Travel Consumer Report (DOT)](https://www.transportation.gov/sites/dot.gov/files/2026-12/December%202026%20ATCR%2012-8-2026.pdf)
- [BTS October 2026 major-airport ranking](https://www.bts.gov/sites/bts.dot.gov/files/2026-12/Table%203%20-%20Ranking%20of%20Major%20Airport%20On-Time%20Arrival%20Performance%20October%202026.xlsx)
- [BTS January–October 2026 major-airport ranking](https://www.bts.gov/sites/bts.dot.gov/files/2026-12/Table%204%20-%20Ranking%20of%20Major%20Airport%20On-Time%20Arrival%20Performance%20Year-to-date%20October%202026.xlsx)
- [BTS marketing-carrier annual summary](https://www.bts.gov/sites/bts.dot.gov/files/2026-12/Table%201%20-%20Marketing%20Carrier%20Summary%20of%20Airline%20On-Time%20Performance%20from%202018%20Year-to-date%20October%202026.xlsx)

BTS defines an on-time arrival as a flight arriving at the gate less than 15 minutes after scheduled gate arrival. The relevant tables use reportable carrier populations and top-30 airport scope where specified.

## Headline findings

| Measure | Finding |
|---|---:|
| National on-time operations share, October 2026 | 79.8% |
| Change vs September | +3.2 percentage points |
| Comparable Jan–Oct 2026 on-time share | 75.38% |
| Comparable Jan–Oct 2025 on-time share | 76.79% |
| Jan–Oct year-over-year change | −1.41 percentage points |
| Best October marketed-carrier network | Delta · 86.36% |
| Lowest October marketed-carrier network | Southwest · 70.18% |
| Carrier-network punctuality spread | 16.18 percentage points |
| Highest Jan–Oct major-airport punctuality | SLC · 83.69% |
| Lowest Jan–Oct major-airport punctuality | SFO · 63.12% |
| Late-arriving aircraft share of attributed delay minutes | 44.99% |

Late-arriving aircraft was the largest attributed delay-minute category. This points to a follow-up review of aircraft rotations, inbound delay propagation, turnaround buffers and schedule recovery. It does not prove which process caused the delay.

## Analyst workflow and tools
- **SQL / DuckDB:** reusable views, aggregation, window functions, carrier and airport scorecards, data-quality checks.
- **Python / Pandas:** source extraction, type validation, data preparation and reproducible analysis.
- **Excel:** executive summary, source tables, pivots and chart-ready analysis.
- **Power BI:** KPI measures and report specification.
- **Streamlit / Plotly:** interactive dashboard.

## Repository contents
- `data/`: selected tidy official source extracts.
- `sql/`: reproducible DuckDB queries.
- `ANALYSIS_FINDINGS.md`: detailed findings and recommendations.
- `DASHBOARD_OVERVIEW.md`: interactive dashboard scope and local run instructions.
- `POWER_BI_MEASURES.dax`: published-summary KPI measures.
- `LINKEDIN_POST.md`: copy-ready project announcement.
- `RESUME_ENTRY.md`: concise project description for a resume.

The complete local project bundle includes the dashboard app, source artefacts, all extracts, Excel workbook, Python extraction and validation scripts, Power BI guide and automated tests.

## Limitations
- The primary analysis uses published aggregate tables, not a complete individual-flight dataset.
- Marketing-carrier networks are distinct from operating carriers; these populations must not be mixed.
- Airport rankings are limited to the 30 airports in the relevant BTS tables.
- Missing carrier-month and carrier-airport observations are not converted to zero.
- October's national operation outcome rows have a 20-operation reconciliation difference versus the published total; this is disclosed rather than forced to balance.
- Delay attribution is descriptive, not causal proof.
- A native `.pbix` file is not included; DAX measures and a report build guide are provided.

## Reproducibility
Use the CSVs and SQL queries in this project folder to reproduce the summary analysis. The full interactive Streamlit app is part of the complete project bundle.
