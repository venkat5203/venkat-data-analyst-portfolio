"""Airline Operations & Service Quality Analytics — published BTS summary dashboard."""
from pathlib import Path
import pandas as pd
import plotly.express as px
import streamlit as st

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

st.set_page_config(page_title="Airline Operations Analytics 2026", page_icon="✈", layout="wide")
st.title("Airline Operations & Service Quality Analytics")
st.caption("Official U.S. DOT / BTS published aggregate tables · Reporting through October 2026")

@st.cache_data
def load_data():
    national = pd.read_csv(DATA / "national-monthly-2026.csv", parse_dates=["month"])
    carriers = pd.read_csv(DATA / "carrier-performance-october-2026.csv")
    airports = pd.read_csv(DATA / "airport-ranking-ytd-october-2026.csv")
    delays = pd.read_csv(DATA / "delay-minutes-october-2026.csv")
    return national, carriers, airports, delays

try:
    national, carriers, airports, delays = load_data()
except Exception as exc:
    st.error(f"Could not load a required published BTS extract: {exc}")
    st.stop()

st.sidebar.header("Analysis controls")
selected_carriers = st.sidebar.multiselect(
    "Marketing-carrier networks", options=carriers["carrier_network"].tolist(),
    default=carriers["carrier_network"].tolist(),
)
carrier_view = carriers[carriers["carrier_network"].isin(selected_carriers)].copy()
rank_mode = st.sidebar.radio("Airport ranking", ["Top 10", "Bottom 10", "All 30"], index=0)
if rank_mode == "Top 10":
    airport_view = airports.nsmallest(10, "rank_2026")
elif rank_mode == "Bottom 10":
    airport_view = airports.nlargest(10, "rank_2026")
else:
    airport_view = airports.copy()

latest = float(national.loc[national["month"].idxmax(), "on_time_arrival_pct"])
previous = float(national.sort_values("month").iloc[-2]["on_time_arrival_pct"])
spread = (float(carrier_view["on_time_arrival_pct"].max() - carrier_view["on_time_arrival_pct"].min())
          if not carrier_view.empty else float("nan"))
best_airport = airports.loc[airports["on_time_arrival_pct_2026"].idxmax()]
late_share = float(delays.loc[delays["category"].eq("Late-arriving aircraft"),
                             "share_of_total_attributed_delay_minutes_pct"].iloc[0])

k1, k2, k3, k4 = st.columns(4)
k1.metric("National on-time · Oct", f"{latest:.1f}%", f"{latest-previous:+.1f} pp vs Sep")
k2.metric("Selected carrier spread", f"{spread:.2f} pp" if pd.notna(spread) else "—")
k3.metric("Top YTD airport", f"{best_airport['airport_code']} · {best_airport['on_time_arrival_pct_2026']:.2f}%")
k4.metric("Late-aircraft delay share", f"{late_share:.2f}%")

left, right = st.columns([1.45, 1])
with left:
    st.subheader("National punctuality trend")
    fig = px.line(national, x="month", y="on_time_arrival_pct", markers=True,
                  labels={"month": "Month", "on_time_arrival_pct": "On-time operations (%)"})
    fig.update_traces(line=dict(width=3), marker=dict(size=8))
    fig.update_yaxes(range=[65, 82], ticksuffix="%")
    fig.update_layout(margin=dict(l=10, r=10, t=20, b=10), height=340)
    st.plotly_chart(fig, use_container_width=True)
with right:
    st.subheader("Attributed delay minutes")
    delay_fig = px.bar(delays.sort_values("share_of_total_attributed_delay_minutes_pct"),
                       x="share_of_total_attributed_delay_minutes_pct", y="category", orientation="h",
                       labels={"share_of_total_attributed_delay_minutes_pct": "Share of attributed minutes (%)",
                               "category": "Delay category"})
    delay_fig.update_layout(margin=dict(l=10, r=10, t=20, b=10), height=340)
    st.plotly_chart(delay_fig, use_container_width=True)

left, right = st.columns(2)
with left:
    st.subheader("October carrier network scorecard")
    if not carrier_view.empty:
        carrier_fig = px.bar(carrier_view.sort_values("on_time_arrival_pct"),
                             x="on_time_arrival_pct", y="carrier_network", orientation="h",
                             color="on_time_arrival_pct", color_continuous_scale="Blues",
                             labels={"on_time_arrival_pct": "On-time arrival (%)", "carrier_network": "Carrier network"})
        carrier_fig.update_layout(coloraxis_showscale=False, margin=dict(l=10, r=10, t=20, b=10), height=390)
        st.plotly_chart(carrier_fig, use_container_width=True)
    else:
        st.info("Select at least one carrier network.")
with right:
    st.subheader(f"Major-airport punctuality · {rank_mode.lower()}")
    airport_fig = px.bar(airport_view.sort_values("on_time_arrival_pct_2026"),
                         x="on_time_arrival_pct_2026", y="airport_code", orientation="h",
                         color="change_pp_vs_2025", color_continuous_scale="RdYlGn",
                         labels={"on_time_arrival_pct_2026": "On-time arrival (%)", "airport_code": "Airport",
                                 "change_pp_vs_2025": "Change vs 2025 (pp)"})
    airport_fig.update_layout(margin=dict(l=10, r=10, t=20, b=10), height=390)
    st.plotly_chart(airport_fig, use_container_width=True)

st.subheader("Analyst's readout")
st.markdown(
    f"- National on-time operations improved **{latest-previous:+.1f} percentage points** from September to October.\n"
    f"- The selected carrier networks show a **{spread:.2f} pp** punctuality spread.\n"
    f"- **{best_airport['airport_code']}** leads the Jan–Oct major-airport table at **{best_airport['on_time_arrival_pct_2026']:.2f}%**.\n"
    f"- Late-arriving aircraft account for **{late_share:.2f}%** of attributed national delay minutes; investigate rotations and recovery buffers before assigning cause."
)

with st.expander("Explore published tables"):
    st.markdown("**National monthly trend**")
    st.dataframe(national, use_container_width=True, hide_index=True)
    st.markdown("**Carrier performance**")
    st.dataframe(carrier_view, use_container_width=True, hide_index=True)
    st.markdown("**Airport rankings**")
    st.dataframe(airports, use_container_width=True, hide_index=True)
    st.markdown("**Delay attribution**")
    st.dataframe(delays, use_container_width=True, hide_index=True)

csv = carrier_view.to_csv(index=False).encode("utf-8")
st.download_button("Download selected carrier scorecard CSV", csv,
                   file_name="bts_carrier_scorecard_october_2026.csv", mime="text/csv")
st.caption("Source: December 2026 Air Travel Consumer Report and BTS airport ranking tables. Published aggregates only; not an individual-flight census. Delay attribution is descriptive, not causal proof.")
